import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { SiGithub, SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { FiCheck, FiCopy, FiFileText } from "react-icons/fi";
import {
    Bottom,
    Channel,
    Channels,
    ContactForm,
    CopyButton,
    Input,
    Label,
    Message,
    Pitch,
    Submit,
    Wrapper,
} from "./style";
import { Section } from "../common/style";
import SectionHeader from "../common/SectionHeader";
import Reveal from "../common/Reveal";
import { profile } from "../../data/resume";
import { isMac } from "../navbar/NavBar";

const SERVICE_ID = process.env.REACT_APP_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_PUBLIC_KEY;

const channels = [
    { icon: <SiGmail />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <FaLinkedin />, label: "LinkedIn", value: "neeraja-anilkumar", href: profile.linkedin },
    { icon: <SiGithub />, label: "GitHub", value: "neeraja-anil", href: profile.github },
    { icon: <FiFileText />, label: "Resume", value: "PDF", href: profile.resume },
];

const Footer = () => {
    const form = useRef();
    const [sending, setSending] = useState(false);
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    const sendEmail = async e => {
        e.preventDefault();
        setSending(true);
        try {
            await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY);
            toast.success("Thanks! Your message is on its way.");
            form.current.reset();
        } catch (error) {
            console.error(error);
            toast.error(`Couldn't send that. Please email me at ${profile.email}.`);
        } finally {
            setSending(false);
        }
    };

    return (
        <>
            <Section id="contact">
                <SectionHeader index="05" eyebrow="Contact" title="Hiring? I'd love to hear about the role." />
                <Wrapper>
                    <Reveal>
                        <Pitch>
                            I'm looking for a software engineering role, ideally backend with Java and Spring
                            Boot. I've shipped React front ends too, so full-stack teams are a good fit as well.
                            Email is the fastest way to reach me, or send a message using the form.
                        </Pitch>
                        <Channels>
                            {channels.map(channel => (
                                <li key={channel.label}>
                                    <Channel
                                        href={channel.href}
                                        target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
                                        rel="noreferrer"
                                    >
                                        {channel.icon}
                                        {channel.label}
                                        <span>{channel.value}</span>
                                    </Channel>
                                </li>
                            ))}
                            <li>
                                <CopyButton type="button" onClick={copyEmail} $copied={copied}>
                                    {copied ? <FiCheck /> : <FiCopy />}
                                    {copied ? "Copied to clipboard" : "Copy email address"}
                                </CopyButton>
                            </li>
                        </Channels>
                    </Reveal>
                    <Reveal delay={120}>
                        <ContactForm ref={form} onSubmit={sendEmail}>
                            <Label>
                                Name
                                <Input type="text" name="from_name" placeholder="Your name" required />
                            </Label>
                            <Label>
                                Email
                                <Input type="email" name="from_email" placeholder="you@company.com" required />
                            </Label>
                            <Label>
                                Message
                                <Message name="message" placeholder="Tell me about the role and team" required rows={5} />
                            </Label>
                            <Submit type="submit" disabled={sending}>
                                {sending ? "Sending…" : "Send message"}
                            </Submit>
                        </ContactForm>
                    </Reveal>
                </Wrapper>
            </Section>
            <Bottom>
                <span>© {new Date().getFullYear()} {profile.name}</span>
                <span>
                    Press <kbd>{isMac ? "⌘" : "Ctrl"}</kbd> <kbd>K</kbd> to jump anywhere
                </span>
            </Bottom>
        </>
    );
};

export default Footer;
