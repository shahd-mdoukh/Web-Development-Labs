
class StudentGrades extends HTMLElement {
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
          color: #d97706;
          margin-top: 0;
        }

        .grade {
          display: flex;
          justify-content: space-between;
          padding: 12px;
          margin-bottom: 8px;
          background: #fffbeb;
          border-radius: 6px;
        }

        .score {
          font-weight: bold;
          color: #059669;
        }
      </style>

      <div class="card">
        <h2>Student Grades</h2>

        <div class="grade">
          <span>Advanced Web Computing</span>
          <span class="score">92%</span>
        </div>

        <div class="grade">
          <span>Software Engineering</span>
          <span class="score">88%</span>
        </div>

        <div class="grade">
          <span>Cloud Computing</span>
          <span class="score">95%</span>
        </div>
      </div>
    `;
  }
}

customElements.define("student-grades", StudentGrades);
