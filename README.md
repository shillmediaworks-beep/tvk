# TVK Mobile Dashboard — Complete

Features: JWT login + refresh, RBAC tabs, approvals, members create (multipart), ID card PDF (PDFKit), React Router, Tailwind, toasts.

## Run
```bash
npm install
cp .env.example .env      # open .env and fill in your secrets
npm run server            # starts mock API at :8787
npm run dev               # start Vite
```
Role demo (by phone last digit on login): …1=admin, …2=state, …3=district, others=member.
