# Fernhouse – static e-commerce site

Plain HTML, CSS and JavaScript. No build step, no server. The cart is stored in the visitor's browser and checkout is a demo that takes no payment.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Put it on GitHub
```
cd fernhouse
git init -b main
git add .
git commit -m "Initial store"
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## Host on S3 (manual first time)
1. Create a bucket (for example `my-fernhouse-site`).
2. Bucket > Permissions > turn off "Block all public access".
3. Paste `bucket-policy.json` as the bucket policy, with your bucket name in it.
4. Bucket > Properties > Static website hosting > Enable. Index document `index.html`, error document `error.html`.
5. Upload the files, or run: `aws s3 sync . s3://YOUR-BUCKET --exclude ".git/*"`
6. Open the website endpoint shown under Static website hosting.

S3 website endpoints are HTTP only. For HTTPS and a custom domain, put CloudFront in front of the bucket and use ACM for the certificate.

## Automate (your DevOps next steps)
- `.github/workflows/deploy.yml` syncs the site to S3 on every push to `main`.
- Later: CloudFront with Origin Access Control (so the bucket can stay private), Route 53, and Terraform or CloudFormation for the infrastructure.

## Make it a real store
This site has no backend. To take real payments, add Stripe Payment Links or Stripe Checkout (with a small Lambda), or move to a platform like Shopify.

## Change the products
Edit `js/products.js`.
