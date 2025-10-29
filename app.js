
    const form = document.getElementById("resume");
    const preview = document.getElementById("resume-preview");
    const linkContainer = document.getElementById("link-container");
    const downloadBtn = document.getElementById("download");
    

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = {
        name: document.getElementById("name").value,
        fathername: document.getElementById("fathername").value,
        cnic: document.getElementById("cnic").value,
        dob: document.getElementById("dob").value,
        status: document.getElementById("status").value,
        nationality: document.getElementById("nationality").value,
        address: document.getElementById("address").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        objective: document.getElementById("objective").value,
        education: document.getElementById("education").value,
        skills: document.getElementById("skills").value,
        Experince:document.getElementById("Experince").value,
        languages: document.getElementById("languages").value
      };

      preview.innerHTML = `
        <h2>${data.name}'s Resume</h2>
        <h3>Personal Information🌟</h3>
        <p><b>Name:</b> ${data.name}</p>
        <p><b>Father Name:</b> ${data.fathername}</p>
        <p><b>CNIC:</b> ${data.cnic}</p>
        <p><b>Date of Birth:</b> ${data.dob}</p>
        <p><b>Marital Status:</b> ${data.status}</p>
        <p><b>Nationality:</b> ${data.nationality}</p>

        <h3>Contact Information📞</h3>
        <p><b>Home Address:</b> ${data.address}</p>
        <p><b>Email:</b> ${data.email}</p>
        <p><b>Contact Number:</b> ${data.phone}</p>

        <h3>Objective💫</h3>
        <p>${data.objective}</p>

        <h3>Education Details🎓</h3>
        <p>${data.education}</p>

        <h3>Skills🌟</h3>
        <p>${data.skills}</p>

        <h3>Experince⭐</h3>
        <p>${data.Experince}</p>
        
        <h3>Languages💫</h3>
        <p>${data.languages}</p>
      `;

      linkContainer.style.display = "block";
    });

    downloadBtn.addEventListener("click", () => {
      const element = document.getElementById("resume-preview");
      const options = {
        margin: 0.5,
        filename: 'My_Resume.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
      };
      html2pdf().from(element).set(options).save();
    });
 
