# Customer Segmentation — Project 4

Build a practical RFM customer-segmentation workflow from raw retail transactions.

## What the project teaches

- why clustering is different from supervised learning
- transaction cleaning before customer-level aggregation
- RFM: Recency, Frequency and Monetary value
- why skewed behavioural features benefit from log transformation
- why scale matters for distance-based clustering
- K-Means and choosing k with silhouette score
- DBSCAN and the idea of noise points
- hierarchical clustering
- PCA as a 2D visualization, not the clustering target
- interpreting cluster profiles without pretending cluster IDs have business meaning
- saving the scaler + K-Means model together
- serving one new RFM profile in Streamlit

## Dataset

UCI Machine Learning Repository — Online Retail, dataset 352.

- 541,909 transaction rows
- transactions from a UK-based non-store retailer
- 2010-12-01 through 2011-12-09
- CC BY 4.0
- DOI: 10.24432/C5BW33

## Run

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python download_data.py
python src/build_segments.py
pytest -q
python -m streamlit run app.py
```

The downloader already verifies the UCI archive against the SHA-256 fingerprint pinned in `download_data.py`. If the fingerprint changes, investigate the source rather than disabling verification. The Streamlit browser workflow passed in [run 47760085645](https://github.com/learnmlacademy/learnmlacademy/actions/runs/47760085645).

## Understand RFM before running the code

Illustrative example (not a measured dataset row): a customer places two completed orders worth £20 and £35, with the most recent purchase 10 days before the chosen reference date. Recency = 10 days, frequency = 2 distinct orders, monetary value = £20 + £35 = £55. Multiple item rows in one invoice do not create multiple orders. Clustering groups similar profiles without a known target label. Scaling prevents a large numeric currency value from automatically dominating distance. A cluster number is an identifier, not a ranking; interpret the measured profile before assigning a business name.
