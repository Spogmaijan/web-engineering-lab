import { submitFeedback } from "./actions";

export default function FeedbackPage() {
  return (
    <section>
      <h1>Send Feedback</h1>
      <p>Please share your feedback with us.</p>

      <form action={submitFeedback}>
        <div>
          <label htmlFor="name">Your Name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
          />
        </div>

        <div>
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            required
          />
        </div>

        <div>
          <label htmlFor="message">Your Feedback</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
          />
        </div>

        <button type="submit">Submit Feedback</button>
      </form>
    </section>
  );
}