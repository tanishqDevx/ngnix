module.exports = {
  apps: [
    {
      name: "basic-website",
      script: "npm",
      args: "start",
      env_production: {
        NODE_ENV: "production",
      },
    },
  ],

  deploy: {
    production: {
      user: "tanishq",
      host: "64.227.173.17",
      ref: "origin/main",
      repo: "git@github.com:tanishqDevx/ngnix.git",
      path: "/var/www/basic-website",
      "pre-setup": "",
      "post-deploy":
        "source ~/.nvm/nvm.sh && npm install && npm run build && pm2 reload ecosystem.config.js --env production",
      ssh_options: "ForwardAgent=yes",
    },
  },
};
