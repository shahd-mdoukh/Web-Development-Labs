# Lab 4 – Micro-Frontends

**Student:** Shahd Mdoukh  
**Course:** Advanced Web Computing  
**University:** Islamic University of Gaza

## 1. Overview

This project implements a Student Portal using two different
front-end architectures: Micro-Frontends and Monolithic.

Both versions display the same student profile, courses,
and grades to compare their resource sizes and loading times.

## 2. Project Structure

- shell/ – Main application that integrates the components.
- student-profile/ – Student information component.
- courses/ – Course list component.
- grades/ – Student grades component.
- monolithic/ – Single-page implementation.
- screenshots/ – Architecture diagram and testing evidence.

## 3. Technologies Used

- HTML5
- CSS3
- JavaScript
- Web Components
- Shadow DOM
- Node.js
- HTTP-Server
- Chrome DevTools

## 4. Requirements

- Node.js and npm
- Google Chrome
- Internet access for the initial package download

## 5. How to Run

Open the Micro-Frontends directory in VS Code.

Run each of the following commands in a separate terminal
from the project root.

### Terminal 1 – Main Application

```bash
npx --yes http-server . -p 4000 -a 127.0.0.1 -c-1
```

### Terminal 2 – Student Profile

```bash
npx --yes http-server ./student-profile -p 4001 -a 127.0.0.1 -c-1
```

### Terminal 3 – Courses

```bash
npx --yes http-server ./courses -p 4002 -a 127.0.0.1 -c-1
```

### Terminal 4 – Grades

```bash
npx --yes http-server ./grades -p 4003 -a 127.0.0.1 -c-1
```

Keep all four terminals running during testing.

## 6. Application URLs

### Micro-Frontends

http://127.0.0.1:4000/shell/

### Monolithic

http://127.0.0.1:4000/monolithic/

## 7. Architecture Diagram

![Architecture Diagram](screenshots/05-architecture-diagram.png)

## 8. Performance Testing

Performance measurements were collected using the Network
tab in Chrome DevTools.

The browser cache was disabled, and network throttling
was set to No throttling.

Each version was tested five times under local conditions.

| Trial | Micro-Frontends | Monolithic |
|---|---:|---:|
| 1 | 50 ms | 18 ms |
| 2 | 25 ms | 15 ms |
| 3 | 21 ms | 13 ms |
| 4 | 29 ms | 18 ms |
| 5 | 23 ms | 17 ms |
| Average | 29.6 ms | 16.2 ms |

## 9. Results

| Metric | Micro-Frontends | Monolithic |
|---|---:|---:|
| HTTP Requests | 4 | 1 |
| Transferred Size | 5.8 kB | 3.7 kB |
| Resource Size | 4.4 kB | 3.3 kB |
| Average Load Time | 29.6 ms | 16.2 ms |

## 10. Conclusion

The monolithic version required fewer HTTP requests and
had a lower average loading time in this experiment.

The Micro-Frontends version introduced additional loading
overhead but allowed each component to be developed,
served, and updated independently.

These results reflect a small application running locally.
Performance may differ in larger production environments.