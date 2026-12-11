import styles from "./Contact.module.css";
import { useState } from "react";

const emptyFormData = { userName: "", userEmail: "", message: ""};

export default function Contact() {
  
  
  const [formData, setFormData] = useState(emptyFormData);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  function handleChange(e) {
                // copies the data that hasn't changed so React doesn't replace them with what you don't pass in
    setFormData({ ...formData, [e.target.name]: e.target.value});
  }                            // this *expression* gets the object that just changed by name, then e.target.value sets its value to the changed data
                               // square brackets around a key mean "use the value inside as the name"

   

  async function handleSubmit(e){
    e.preventDefault();
    setError(null); // If the user tries submitting again, we need to clear the error.

    try {
      setSending(true);
      const response = await fetch("https://formspree.io/f/meakaajq", {
        method: "POST",                         // POST means "I'm sending data"
        headers: {                              // extra info about the request
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok){
        setSubmitted(true); // display thank-you message
        setFormData(emptyFormData); // for in case user wants to send another message
      }
      else {
        throw new Error(`Server error: ${response.status}`);
      }
    } catch (err) {
        console.error(err)
        setError(true);
    } finally {
        setSending(false);
    }
  }

  return (
    <div className={styles.page}>
      {submitted ? (
        <div className={styles.thankYou}>
          <h2>Thank you for your message!</h2>
          <button type="button" onClick={() => setSubmitted(false)}>Submit another</button>
        </div>            // Arrow function makes it run only when button is clicked
      ) : (
        <form className={styles.contact} onSubmit={handleSubmit}>
          <h2>Contact Form</h2>

          <div className={styles.inputBox}>
            <input
              type="text"
              id="userName"
              className={styles.field}
              autoComplete="name"
              name="userName"
              placeholder=" "
              value={formData.userName}
              onChange={handleChange}
              required
            />
            <label className={styles.label} htmlFor="userName">Name</label>
          </div>

          <div className={styles.inputBox}>
            <input
              type="email"
              id="userEmail"
              className={styles.field}
              autoComplete="email"
              name="userEmail"
              placeholder=" "
              value={formData.userEmail}
              onChange={handleChange}
              required
            />
            <label className={styles.label} htmlFor="userEmail">Email</label>
          </div>

          <div className={styles.inputBox}>
            <textarea
              id="message"
              className={styles.field}
              rows={6}
              name="message"
              placeholder=" "
              value={formData.message}
              onChange={handleChange}
              required
            />
            <label className={styles.label} htmlFor="message">Your message</label>
          </div>

          {error && <p>We actually don't want to hear from you, baaahaaa</p>}
          <button type="submit" disabled={sending}>{sending ? "Sending..." : "Send message"}</button>
        </form>
      )}
    </div>
  );
}
