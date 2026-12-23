import type { FC } from "react";
import { EXTERNAL_LINK_PROPS } from "../lib/linkify";

const Contact: FC = () => (
  <footer className="contact" id="contact">
    <div className="inner">
      <h2>Get in touch</h2>
      <a className="email" href="mailto:davidkevork@gmail.com">
        davidkevork@gmail.com
      </a>
      <ul>
        <li>
          <a href="tel:+61421973849">
            Phone <span>+61 421 973 849</span>
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/david-kevork/" {...EXTERNAL_LINK_PROPS}>
            LinkedIn <span>david-kevork</span>
          </a>
        </li>
        <li>
          <a href="https://github.com/davidkevork" {...EXTERNAL_LINK_PROPS}>
            GitHub <span>davidkevork</span>
          </a>
        </li>
      </ul>
    </div>
  </footer>
);

export default Contact;
