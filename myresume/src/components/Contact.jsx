import { useEffect } from "react";
import $ from "jquery";

function Contact() {
  useEffect(() => {
    $("#contactForm").submit(function (e) {
      let name = $("#name").val();
      let email = $("#email").val();
      let message = $("#message").val();

      if (name === "" || email === "" || message === "") {
        alert("Tous les champs sont obligatoires");
        e.preventDefault();
      }
    });
  }, []);

  return (
    <section className="contact">
      <h1>Contact</h1>

      <form id="contactForm">
        <input id="name" type="text" placeholder="Nom" />

        <input id="email" type="email" placeholder="Email" />

        <textarea id="message" placeholder="Message"></textarea>

        <button type="submit">Envoyer</button>
      </form>
    </section>
  );
}

export default Contact;
