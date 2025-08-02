import React from "react";
import './home.css';
import Hero1 from "../components/hero1";
import Features from "../components/features";
import { Card } from "../components/card";
import Signup from "../components/signup";
import { motion, spring } from "framer-motion";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

export function Home() {
    return(
        <motion.div className="home">
        <Navbar></Navbar>
        <Hero1></Hero1>
        <Features heading={'Binary - the Assistant'} desc = {'Binary stays at the corner of your screen and is ready to answer your questions anytime!'} 
        imgsrc='src\assets\brain.jpg'>
        </Features>
        <Features heading={'Binary - the Notes App'} desc = {'Binary stores and learns from your notes!'} 
        imgsrc='src\assets\notes.jpg' isrev={true}>
        </Features>
        <motion.h1 className='feat-title' 
            initial={{opacity: 0, x: -200}}
            whileInView={{opacity: 1, x: 0}}
            transition={{type: 'spring', duration: 1}}
        > <b> Presenting your very own assistant. </b> </motion.h1>
        <div className="cards">
            <Card title={'Just say the magic word.'} desc={'Binary will wait until you call its name, and then spring into action once you do!'} imgsrc='src\assets\database.jpg'></Card>
            <Card title={'The future of Note-Taking'} desc={'Binary Notes uses a RAG-based storage, storing data for your assistant to refer.'} imgsrc='src\assets\notetaking.jpg'></Card>
        </div>

        <Signup></Signup>
        <Footer></Footer>
        </motion.div>
    )
}