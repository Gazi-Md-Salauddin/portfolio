"use client";
import React, { useRef } from 'react';
import { Input, TextArea, Button } from "@heroui/react";
import { IoLocationOutline } from "react-icons/io5";
import emailjs from '@emailjs/browser';
import { toast } from 'react-hot-toast';
import { motion } from "framer-motion";
import { IoIosSend } from "react-icons/io";

const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm('service_9b7sbrk', 'template_t6qgdoo', form.current, 'Gw0JwKahnPSpb7MqG')
            .then((result) => {
                toast('Message sent successfully',
                    {
                        icon: '👏',
                        style: {
                            borderRadius: '10px',
                            background: '#333',
                            color: '#fff',
                        },
                    }
                );
                e.target.reset();
            }, (error) => {
                alert(error.text);
                alert("");
            });
    };

    return (
        <section id="contact" className="py-24 bg-[#020617] text-white">
            <motion.div initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.3 }} className="container mx-auto bg-white/5 border border-white/10 rounded-xl px-6 py-6">
                <h2 className="text-xl mb-8 text-blue-400 uppercase">Contact Me</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/*Left Side*/}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-black font-display mb-6">
                            Let’s <span className="text-gradient">build something great</span>
                        </h2>

                        <p className="text-muted-foreground text-base mb-10 leading-relaxed">
                            I’m currently learning and building web development
                            projects. If you have any feedback, ideas, or
                            collaboration opportunities, feel free to reach out.
                        </p>

                        <div className="space-y-5">
                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center">
                                    📧
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground uppercase tracking-widest">
                                        Email
                                    </p>
                                    <p className="font-semibold">
                                        mdsalauddin329132@gmail.com
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center">
                                    <IoLocationOutline />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground uppercase tracking-widest">
                                        Location
                                    </p>
                                    <p className="font-semibold">Habiganj, Bangladesh</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*Right Side*/}
                    <form ref={form} onSubmit={sendEmail} className="space-y-4 bg-white/5 border border-white/10 shadow-sm py-10 px-6 md:mr-6 rounded-xl">
                        <Input required label="Name" name="name" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-primary transition" placeholder="Enter Your Full Name" /><br />
                        <Input required label="Email" name="email" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-primary transition" placeholder="Enter Your email" /><br />
                        <TextArea
                            label="Message"
                            name="message"
                            className="w-full bg-white/5 border border-white/10 text-white rounded-xl p-4 focus:outline-none focus:border-primary transition"
                            placeholder="Write Your message"
                            required
                        />

                        <Button type="submit" color="primary" className="w-full">
                            <IoIosSend />Send Message
                        </Button>
                    </form>
                </div>
            </motion.div>
        </section>
    );
};
export default Contact;
