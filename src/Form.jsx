import "./Form.css";
function Form() {
  function handleSubmit() {
    alert("Form submitted!");
  }
  return (
    <div className="container">
      <div className="header">
        <h1>Contact Us</h1>
      </div>

      <div className="form-container">
        <form id="contactForm">
          <div className="form-group">
            <label htmlFor="name" className="required">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="required">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <select id="subject">
              <option value="">Select a subject</option>
              <option value="general">General Inquiry</option>
              <option value="support">Technical Support</option>
              <option value="billing">Billing Question</option>
              <option value="feedback">Feedback</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message" className="required">
              Message
            </label>
            <textarea
              id="message"
              placeholder="Type your message here..."
              required
            ></textarea>
          </div>

          <button onClick={handleSubmit}>Send Message</button>
        </form>

        <div className="success-message" id="successMessage">
          Thank you for your message! We'll get back to you soon.
        </div>
      </div>
    </div>
  );
}
export default Form;

/*
const fruit = (name) => {
  alert("outside: " + name);
};

function App() {
  const name = "Subhadip";
  let path =
    "data:image/jpeg;base64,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";
  const userArray = ["subhadip", "avinash", "patra"];
  const userObj = {
    name: "subhadip",
    mail: "subhadip@example.com",
  };
  let x = 10;
  let y = 20;
  // function fruit() {
  //   return "Apple";
  // }
  function sum(a, b) {
    return a + b;
  }
  function operation(a, b, op) {
    if (op === "+") {
      return a + b;
    } else if (op === "-") {
      return a - b;
    } else {
      return a * b;
    }
  }
  function functionCall() {
    alert("button clicked");
  }
  // const fruit = (name) => {
  //   alert("inside: " + name);
  // };

  return (
    <>
      <h1> jsx with curly Braces</h1>
      <h1>{name ? name : "user not found"}</h1>
      <h1>{x + y}</h1>
      {<h1>{fruit()}</h1> }
      <h1>{sum(1, y)}</h1>
      <h1>{operation(x, y, "+")}</h1>
      <h1>{operation(x, y, "-")}</h1>
      <h1>{operation(x, y, "hikmm")}</h1>
      <h1>{userObj.mail}</h1>
      <h1>{userArray[2]}</h1>
      <img src={path} />
      <br />
      <input type="text" value={name} /> <br />
      <button onClick={() => fruit("Apple")}>Apple</button>
      <button onClick={() => fruit("Banana")}>Banana</button>
    </>
  );
}

export default App;
*/
