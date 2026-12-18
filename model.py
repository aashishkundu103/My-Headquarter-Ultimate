"""Synthetic learning example. Run python -m pip install pandas scikit-learn"""
from pathlib import Path
import pandas as pd
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.dummy import DummyClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import average_precision_score
df=pd.read_csv(Path(__file__).with_name('churn.csv'))
# Each customer appears once. Assume 30-day labels have matured between cohorts.
# Never include id, month or after_churn (a deliberate leakage trap).
features=['inactive_days','visits','tickets']
train=df[df.month<=4]
valid=df[df.month==5]
test=df[df.month==6]
def report(model,data):
    scored=data.assign(score=model.predict_proba(data[features])[:,1])
    top=scored.nlargest(len(data)//5,'score')
    ap=average_precision_score(scored.churn30,scored.score)
    print('AP',round(ap,3),'precision@20%',top.churn30.mean(),'missed',scored.churn30.sum()-top.churn30.sum())
    return ap
models=[DummyClassifier(strategy='prior'),make_pipeline(StandardScaler(),LogisticRegression()),DecisionTreeClassifier(max_depth=4,random_state=42)]
scores=[]
for model in models:
    model.fit(train[features],train.churn30)
    print(type(model).__name__,'validation')
    scores.append(report(model,valid))
print('One final test of validation winner by AP')
report(models[scores.index(max(scores))],test)
