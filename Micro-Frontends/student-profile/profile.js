
class StudentProfile extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: "open" });

    shadow.innerHTML = `
      <style>
        .card {
          background: white;
          padding: 20px;
          border-radius: 12px;
          border: 1px solid #ddd;
          font-family: Arial, sans-serif;
        }

        h2 {
          color: #2563eb;
          margin-top: 0;
        }

        p {
          color: #444;
          line-height: 1.6;
        }
      </style>

      <div class="card">
        <h2>Student Profile</h2>
        <p><strong>Name:</strong> Shahd Mdoukh</p>
        <p><strong>Program:</strong> Master's in IT</p>
        <p><strong>University:</strong> Islamic University of Gaza</p>
      </div>
    `;
  }
}

customElements.define("student-profile", StudentProfile);
