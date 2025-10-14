# Deploy Feedback360 to Google Cloud - Step by Step

## ✅ Current Status

**Everything is ready!**
- ✅ Login working: admin@feedback360.edu / admin123
- ✅ Student account: student@feedback360.edu / student123
- ✅ 5 mentors pre-loaded
- ✅ Database configured
- ✅ Application built successfully
- ✅ All deployment files ready

---

## 🚀 Choose Your Deployment Method

### Option 1: Firebase Hosting (EASIEST - 2 Minutes)

#### Step 1: Install Firebase Tools
```bash
npm install -g firebase-tools
```

#### Step 2: Login to Firebase
```bash
firebase login
```
This will open your browser. Login with your Google account.

#### Step 3: Initialize Firebase
```bash
firebase init hosting
```

**Answer the prompts:**
- **Select a project**: Choose "Create a new project" or use existing
- **What directory?** Type: `dist`
- **Single-page app?** Type: `y` (yes)
- **Automatic builds?** Type: `n` (no)
- **Overwrite index.html?** Type: `n` (no)

#### Step 4: Deploy
```bash
npm run build
firebase deploy --only hosting
```

**Done!** Your app will be at: `https://YOUR-PROJECT-ID.web.app`

**Cost:** FREE (Firebase free tier)

---

### Option 2: Google Cloud Run (AUTO-SCALING)

#### Step 1: Install Google Cloud SDK

**macOS:**
```bash
brew install google-cloud-sdk
```

**Ubuntu/Debian:**
```bash
sudo apt-get install google-cloud-sdk
```

**Windows:** Download from https://cloud.google.com/sdk/docs/install

#### Step 2: Login
```bash
gcloud auth login
```

#### Step 3: Set Project
```bash
# Create project at: https://console.cloud.google.com/projectcreate
# Then set it:
gcloud config set project YOUR-PROJECT-ID
```

#### Step 4: Deploy
```bash
gcloud run deploy feedback360 \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

Say "y" when prompted to enable APIs.

**Done!** Your app will be at: `https://feedback360-xxxxx-uc.a.run.app`

**Cost:** ~$0-5/month (Cloud Run free tier is generous)

---

### Option 3: Google Compute Engine (Full Control)

#### Step 1: Create VM
```bash
gcloud compute instances create feedback360-vm \
  --image-family=ubuntu-2004-lts \
  --image-project=ubuntu-os-cloud \
  --machine-type=e2-micro \
  --zone=us-central1-a \
  --tags=http-server
```

#### Step 2: Allow HTTP Traffic
```bash
gcloud compute firewall-rules create allow-http-80 \
  --allow tcp:80 \
  --target-tags http-server
```

#### Step 3: SSH into VM
```bash
gcloud compute ssh feedback360-vm --zone=us-central1-a
```

#### Step 4: Install Node.js and Nginx
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install nginx
sudo apt install -y nginx
```

#### Step 5: Upload Your Files

**On your local machine:**
```bash
# Build the app first
npm run build

# Create a tar file
tar -czf feedback360.tar.gz dist/

# Upload to VM
gcloud compute scp feedback360.tar.gz feedback360-vm:~ --zone=us-central1-a
```

#### Step 6: Set Up Nginx on VM

**Back in the SSH session:**
```bash
# Extract files
tar -xzf feedback360.tar.gz
sudo mkdir -p /var/www/feedback360
sudo cp -r dist/* /var/www/feedback360/

# Create nginx config
sudo nano /etc/nginx/sites-available/feedback360
```

**Paste this config:**
```nginx
server {
    listen 80;
    server_name _;

    root /var/www/feedback360;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Enable and restart:**
```bash
sudo ln -s /etc/nginx/sites-available/feedback360 /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx
```

#### Step 7: Get Your IP
```bash
gcloud compute instances describe feedback360-vm \
  --zone=us-central1-a \
  --format='get(networkInterfaces[0].accessConfigs[0].natIP)'
```

Visit: `http://YOUR-VM-IP`

**Cost:** ~$7-10/month (e2-micro instance)

---

## 📋 Testing Your Deployment

Once deployed, test with these accounts:

**Admin:**
- Email: `admin@feedback360.edu`
- Password: `admin123`

**Student:**
- Email: `student@feedback360.edu`
- Password: `student123`

### Quick Test Checklist:
1. ✅ Can you login as admin?
2. ✅ Can you see the 5 mentors in "Manage Mentors"?
3. ✅ Can you create a feedback session?
4. ✅ Can you logout and login as student?
5. ✅ Can you submit feedback?

---

## 🔧 Troubleshooting

### "Command not found"
Make sure you've installed the required CLI tools and restarted your terminal.

### Build fails
```bash
rm -rf node_modules dist
npm install
npm run build
```

### Can't access deployed app
- Wait 2-3 minutes after deployment
- Use HTTPS, not HTTP (for Cloud Run/Firebase)
- Clear browser cache

### Login not working after deployment
The app is already configured to use Supabase. If login fails:
1. Check browser console (F12)
2. Verify you're using the correct credentials
3. Try creating a new account via registration

---

## 🎉 What's Next?

After deployment:

1. **Test Everything**: Use the testing checklist above
2. **Customize**: Add your institution's branding
3. **Add Data**: Create more mentors and sessions
4. **Invite Users**: Share the URL and let people register
5. **Optional**: Set up a custom domain

### Setting Up Custom Domain

**Firebase:**
```bash
firebase hosting:channel:create live
# Then add custom domain in Firebase Console
```

**Cloud Run:**
```bash
gcloud run domain-mappings create \
  --service feedback360 \
  --domain your-domain.com \
  --region us-central1
```

---

## 💰 Cost Summary

- **Firebase**: FREE for most institutions
- **Cloud Run**: $0-5/month (free tier covers small usage)
- **Compute Engine**: ~$7-10/month (always running)
- **Supabase**: FREE (500MB database, 50K users)

**Recommended for institutions:**
- Small (<500 students): Firebase Hosting
- Medium (500-5000): Cloud Run
- Large (>5000): Cloud Run or Compute Engine

---

## 📞 Need Help?

### Common Issues:

**"Project not found"**
```bash
# Create project at: https://console.cloud.google.com
# Then set it: gcloud config set project YOUR-PROJECT-ID
```

**"Permission denied"**
```bash
# Re-authenticate:
gcloud auth login
firebase login
```

**"Port already in use"**
```bash
# For Cloud Run, this shouldn't happen
# For Compute Engine: sudo systemctl restart nginx
```

---

## 📚 Documentation

- Full docs: See `DEPLOYMENT.md`
- Testing guide: See `TESTING.md`
- Project overview: See `README.md`

---

**Ready to deploy?** Choose Option 1 (Firebase) for the easiest deployment! 🚀
