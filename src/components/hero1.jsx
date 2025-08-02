import React from "react";
import './hero1.css';
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./svg_logo";

export function Hero1() {
    return(
        <>
        <motion.div className="hero1">
        <Logo></Logo>
            {/* <motion.img
            className="content" initial = { { opacity: 0, y: -50}}
                                    animate = {{ opacity: 1, y: 0}}
                                    exit = {{ opacity: 0, y: 50}}
                                    transition={{duration: 0.8}} 
            src="src\assets\Binary Logo.png" alt="logo" id='logo'></motion.img> */}
            <div className="heropage">
                <AnimatePresence>
                    <motion.h1 id='heading'
                        initial = { { opacity: 0, y: -200}}
                        animate = {{ opacity: 1, y: 0}}
                        exit = {{ opacity: 0, y: 200}}
                        transition={{duration: 1.5}}
                    > <b>Presenting Binary and Binary Notes. </b></motion.h1>
                    <motion.h2 id='subtext'
                        initial = { { opacity: 0, y: 200}}
                        animate = {{ opacity: 1, y: 0}}
                        exit = {{ opacity: 1, y: -200}}
                        transition={{duration: 1.5}}
                    > Your Personal AI Assistant and Notes App. </motion.h2>
                </AnimatePresence>
                <br></br>
                <br></br>
            </div>
        </motion.div>
        </>
    )
}

export default Hero1;