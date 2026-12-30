
class StudentCourses extends HTMLElement {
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
          color: #059669;
          margin-top: 0;
        }

        li {
          padding: 10px;
          margin-bottom: 8px;
          background: #f0fdf4;
          border-radius: 6px;
          color: #444;
        }

        ul {
          list-style: none;
          padding: 0;
        }
      </style>

      <div class="card">
        <h2>Courses</h2>
        <ul>
          <li>Advanced Web Computing</li>
          <li>Software Engineering</li>
          <li>Cloud Computing</li>
        </ul>
      </div>
    `;
  }
}

customElements.define("student-courses", StudentCourses);
