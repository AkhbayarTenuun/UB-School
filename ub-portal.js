function initiateRecovery() {
    const u = document.getElementById('l-user').value.trim();
    const user = users.find(x => x.u === u);
    if (!user) return alert("User not found");
   
    recoveryUser = u;
    const email = prompt("Enter your Gmail address:");
    if (!email) return;

    // Generate a 5-digit random code
    recoveryCode = Math.floor(10000 + Math.random() * 90000).toString();

    // Send via EmailJS
    emailjs.send("service_0j9a2ap", "template_186t2gm", {
        to_email: email,
        code: recoveryCode,
        to_name: u
    }).then(() => {
        alert("Verification code has been sent to your email.");
        document.getElementById('auth-title').innerText = "Enter Verification Code";
        document.getElementById('auth-btn').innerText = "Verify & Reset";
        document.getElementById('auth-btn').onclick = verifyCode;
        document.getElementById('l-user').value = "";
        document.getElementById('l-user').placeholder = "Enter 5-digit Code";
    }).catch(err => {
        alert("Error sending email: " + err.text);
        console.error(err);
    });
}
function toggleTheme() {
    document.body.classList.toggle('light-mode');
    // Save preference to localStorage so it stays on refresh
    const isLight = document.body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

// Check for saved theme on load
window.onload = () => {
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
    }
    if (activeUser) showDashboard();
};
function redeemPrize(prizeName, cost) {
    const userObj = users.find(u => u.u === activeUser);
    const totalPoints = dailyScores.filter(s => s.student === activeUser).reduce((acc, curr) => acc + parseInt(curr.score || 0), 0);

    if (totalPoints >= cost) {
        // Collect the required data
        const redemptionData = {
            firstName: userObj.first,
            lastName: userObj.last,
            prize: prizeName,
            grade: userObj.grade,
            timestamp: new Date().toLocaleString()
        };

        // Simulated "Email" Notification
        console.log("SENDING REDEMPTION EMAIL TO ADMIN:", redemptionData);
        alert("Prize requested! Your teacher has been notified of your redemption.");
       
        // Optionally store this in localStorage so an admin can view it later
        let pendingRedemptions = JSON.parse(localStorage.getItem('pendingRedemptions') || "[]");
        pendingRedemptions.push(redemptionData);
        localStorage.setItem('pendingRedemptions', JSON.stringify(pendingRedemptions));
    } else {
        alert("Not enough points!");
    }
}