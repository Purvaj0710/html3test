document.body.innerHTML = `
<style>
  body { font-family: Arial; background:#f2f2f2; padding:40px; }
  .box { max-width:400px; margin:auto; padding:20px; background:white; border-radius:10px; box-shadow:0 0 10px rgba(0,0,0,0.2); }
  h2 { text-align:center; }
  input { width:100%; padding:10px; margin:10px 0; border:1px solid #ccc; border-radius:5px; }
  button { width:100%; padding:10px; background:#007bff; color:white; border:none; border-radius:5px; cursor:pointer; }
</style>

<div class="box">
  <h2>Session Expired</h2>
  <p>Please log in again to continue.</p>

  <input type="text" placeholder="Username" disabled>
  <input type="password" placeholder="Password" disabled>

  <button onclick="alert('This is a safe PoC — no data collected.')">
    Login
  </button>
</div>
`;