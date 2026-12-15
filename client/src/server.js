cat > src/server.js <<'EOF'
require('dotenv').config();

const app = require('./app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`DevTrack API running on port ${PORT}`);
});
EOF
