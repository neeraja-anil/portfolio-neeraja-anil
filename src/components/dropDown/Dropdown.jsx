import React from "react";
import { CloseButton, CloseIcon, Container, Item, ResumeLink } from "./style";
import { navLinks, scrollProps } from "../navbar/NavBar";
import { profile } from "../../data/resume";

const Dropdown = ({ isOpen, toggle }) => {
    return (
        <Container $isOpen={isOpen} aria-hidden={!isOpen}>
            <CloseButton onClick={toggle} aria-label="Close menu">
                <CloseIcon />
            </CloseButton>
            {navLinks.map(link => (
                <Item key={link.to} to={link.to} href={`#${link.to}`} onClick={toggle} {...scrollProps}>
                    {link.label}
                </Item>
            ))}
            <ResumeLink href={profile.resume} target="_blank" rel="noreferrer">
                Resume
            </ResumeLink>
        </Container>
    );
};

export default Dropdown;
