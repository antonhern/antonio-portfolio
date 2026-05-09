"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Wrench,
  Radio,
  CircuitBoard,
  LinkIcon,
  Mail,
  ExternalLink,
  Download,
  ChevronRight
} from "lucide-react";

const projects = [
  {
    title: "Robotic Sorting System",
    subtitle:
      "Multi stage electromechanical robot for object detection, weighing, classification, and sorting.",
    details: `
    This project was my most complete electromechanical build.
    I worked on the full system flow from object detection to sorting,
    including CAD structure, sensor integration, actuator sequencing,
    and embedded state-machine logic.

    The system used IR detection, a load cell, inductive sensing,
    DC motors, servos, a solenoid, and a stepper-driven sorting mechanism.
    
    MAJOR CHALLENGES
    1.Load Cell Issues: One of the biggest challenges was the instability of our load cell. Despite rewiring and calibrating multiple times, it still gave unreliable readings. We ultimately had to abandon it and redesign the sorting logic to use IR sensors and coin counting instead of weight based classification.
    
    2.Mechanical Jamming: Coins can jam inside the funnel or throttle mechanism, especially when multiple coins dropped at the same time or landed on edge. To solve this problem we added a mixer motor that would spin constantly to avoid any kinds of jams.
    
    3.Timing Synchronization: Coordinating the timing between coin detection, pizza rotation, and servo flipping was difficult. Initially the servo would trigger too early or the pizza would rotate too fast before a coin would drop. We fixed this by adjusting ES_timer delays and adding them to our states. 
    
    4.Power and Overheating: The stepper motor driver & servo control signal began overheating during long test sorting runs, which risked the stability of our system. We lowered the current the driver outputted by turning its potentiometer down while recontrolling the servo required the uno32 board to be cooled.
    
    5.Wiring: The wiring of all actuators and sensors was very difficult to manage. We had a lot of trouble with keeping things attached and wired to the UNO32 as well as staying connected to their power rails. To fix this problem we used a combination of tape and hot glue to keep the wires connected.

    `,
    documentLink: "/ECE118-Final Project Report-Group3.pdf",
    documentLabel: "View Full Report",  
    image: "/Screenshot 2026-05-08 220535.png", 
    gallery: [
      "/Screenshot 2026-05-08 220535.png",
      "/number3.png",
      "/number4.png",
      "/number5.png",
      "/hsm.png"
    ],
    tags: [
      "PIC32",
      "Embedded C",
      "HSM",
      "Sensors",
      "Motors",
      "Servos",
      "Solenoid",
      "Stepper", 
      "H-Bridge"
    ],
    icon: <Wrench className="h-6 w-6" />,
    imageLabel: "Sorting Bot CAD Screenshot",
    overview:
      "Designed and built a robotic sorting platform integrating IR sensors, a load cell, an inductive sensor, DC motors, servos, a solenoid, and a stepper-driven sorting mechanism.",
    bullets: [
      "Implemented event-driven control logic using a hierarchical state machine in embedded C.",
      "Integrated sensors and actuators into a full electromechanical workflow from detection to sorting.",
      "Debugged timing, sensor reliability, wiring, actuator sequencing, and state transitions through iterative testing."
    ]
  },
  {
    title: "Cat Interactive Robot",
    subtitle:
      "Interactive ESP32-based robot that responds to sensor input and dispenses treats.",
    tags: [
      "ESP32",
      "Sensors",
      "Servo",
      "Embedded C/C++",
      "State Machine",
      "Prototyping"
    ],
    details: `
    This project was an interactive robotics concept built around embedded control,
    sensor interaction, and simple behavioral robotics. The goal was to create a
    system that could respond to interaction, activate movement or play behavior,
    and eventually trigger a treat-dispensing mechanism for a cat.

    The project focused heavily on embedded logic and subsystem integration rather
    than polished manufacturing. I designed the behavior around state-machine style
    control so the robot could transition between idle, interaction, activation,
    and dispensing states in a predictable way.

    The system concept used an ESP32 microcontroller alongside sensors and servo
    actuation to create physical responses based on interaction. A major area of
    focus was thinking through actuator timing, sensor reliability, interaction
    flow, and how a robot should respond consistently to real-world user behavior.

    This project helped strengthen my understanding of embedded robotics concepts,
    sensor-actuator integration, behavioral logic, and hardware prototyping.
    `,
    image: "/catbot1.png",

    gallery: [
      "/catbot1.png",
      "/catbot2.png"
    ],
    icon: <Cpu className="h-6 w-6" />,
    imageLabel: "Add photo / short demo video thumbnail",
    overview:
      "Built an interactive robot concept that used sensor input, servo actuation, and custom embedded control logic to manage idle, interaction, and dispensing behaviors.",
    bullets: [
      "Designed the behavior around state-machine logic for predictable embedded control.",
      "Performed wiring, mechanical assembly, and subsystem testing.",
      "Focused on sensor-actuator interaction and real-world user behavior."
    ]
  },
  {
    title: "FPGA Data Pipeline",
    subtitle:
      "Verilog-based synchronous data pipeline with FSM-controlled packet flow and buffering.",
    tags: [
      "Verilog",
      "Vivado",
      "RTL",
      "FSM",
      "FIFO",
      "Testbenches",
      "Waveforms"
    ],
    details: `
    This project focused on FPGA-based digital design and synchronous data flow
    control using Verilog. The goal was to design RTL modules capable of handling
    deterministic packet movement, buffering, and finite-state-machine based
    control logic.

    The project emphasized synchronous design principles, timing correctness,
    state-machine behavior, and reliable data movement between modules. I worked
    with concepts including FIFO buffering, reset handling, packet coordination,
    and waveform-level debugging through simulation.

    A major focus of the project was verification and debugging. I used
    testbenches and waveform analysis to validate module behavior, verify FSM
    transitions, debug timing-related issues, and ensure reliable data flow under
    different operating conditions.

    This project strengthened my understanding of RTL design, FPGA development
    workflows, simulation-driven debugging, and hardware-oriented problem solving.
    `,
    image: "/waveform1.png",

    gallery: [
      "/waveform1.png",
      "/waveform2.png"
    ],
    icon: <CircuitBoard className="h-6 w-6" />,
    imageLabel: "Add waveform screenshot / block diagram",
    overview:
      "Designed and verified RTL modules representative of telemetry-style data movement, emphasizing deterministic hardware behavior, state machines, and timing correctness.",
    bullets: [
      "Created synchronous logic modules using Verilog and FSM-based control.",
      "Validated behavior with self-checking testbenches and waveform analysis.",
      "Debugged edge cases, timing behavior, and data integrity during simulation."
    ]
  },
  {
    title: "ESP32 Telemetry + Automation System",
    subtitle:
      "Sensor-to-action embedded pipeline using environmental data and automation logic.",
    tags: [
      "ESP32",
      "Telemetry",
      "Sensors",
      "Python",
      "Automation",
      "Networking",
      "IoT"
    ],
        image: "/this2.png",

    gallery: [
      "/this1.png",
      "/this2.png",
      "/this3.png",
      "this4.png"
    ],
    details: `
    This project focused on embedded telemetry, environmental sensing, and
    hardware-software integration using an ESP32-based system. The goal was to
    collect real-time temperature and humidity data and connect that information
    into a larger automation and monitoring workflow.

    The system used sensors connected to an ESP32 microcontroller to gather
    environmental data, transmit readings, and support automated decision-making
    based on changing conditions. I explored how embedded systems could interact
    with networking tools, storage systems, and automation scripts to create a
    full end-to-end telemetry pipeline.

    A major focus of the project was reliable sensor communication, real-time
    data handling, and practical integration between embedded hardware and
    software systems. I also worked with Raspberry Pi infrastructure, Linux-based
    tools, and networking concepts while expanding the system.

    This project strengthened my understanding of IoT-style architectures,
    telemetry systems, embedded networking, automation concepts, and distributed
    hardware integration.
    `,
    icon: <Radio className="h-6 w-6" />,
    imageLabel: "Add dashboard / wiring / ESP32 photo",
    overview:
      "Built an ESP32-based system that collected temperature and humidity data and connected that data to an automation pipeline for environmental control decisions.",
    bullets: [
      "Collected real-time sensor data from embedded hardware.",
      "Built an end-to-end flow from microcontroller data to automated decision-making.",
      "Worked on practical system integration across embedded hardware, networking, and software scripts."
    ]
  }
];

const skills = [
  "Embedded C/C++",
  "Python",
  "Verilog",
  "PIC32",
  "ESP32",
  "Raspberry Pi",
  "FSM/HSM Design",
  "SPI / I2C / UART",
  "PWM / ADC / GPIO",
  "Motors & Servos",
  "Sensors & Actuators",
  "Oscilloscopes",
  "Logic Analyzers",
  "Soldering",
  "Prototyping",
  "Linux",
  "Git",
  "Fusion 360 / Onshape"
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function Portfolio() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a
            href="#top"
            className="font-semibold tracking-tight text-white"
          >
            Antonio Hernandez Ruiz
          </a>

          <div className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
            <a href="#projects" className="hover:text-white">
              Projects
            </a>

            <a href="#skills" className="hover:text-white">
              Skills
            </a>

            <a href="#about" className="hover:text-white">
              About
            </a>

            <a href="#contact" className="hover:text-white">
              Contact
            </a>
            <a href = "#resume" className = "hover:text-white">
              Resume
            </a>
          </div>
        </nav>
      </header>
      
      <main id="top">
        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.15fr_0.85fr] md:py-28">
          <motion.div {...fadeUp}>
            <p className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              Robotics • Embedded Systems • Hardware Integration
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-white md:text-4xl">
              Hands on computer engineer focused on robotic and embedded systems.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              I’m a Computer Engineering graduate from UC Santa Cruz focused on
              robotics, embedded systems, digital hardware, FPGA development. I love hands on work and
              the integration of electromagnetic systems.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-medium text-zinc-950 hover:bg-zinc-200"
              >
                View Projects <ChevronRight className="h-4 w-4" />
              </a>

              <a
                href="/Antonio_Hernandez_Ruiz_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-3 font-medium text-white hover:bg-white/10"
              >
                Resume <Download className="h-4 w-4" />
              </a>
            </div>

          <div className="mt-8 flex flex-col gap-4 text-zinc-300">

            <a
              href="https://www.linkedin.com/in/antonio-hernandez-ruiz-8a7446247/"
              target="_blank"
              className="flex items-center gap-3 hover:text-white"
            >
              <LinkIcon className="h-5 w-5" />
              <span>LinkedIn</span>
            </a>

              <a
                
                href="mailto:ahernruiz16@gmail.com"
                className="flex items-center gap-3 hover:text-white"
              >
                 <Mail className="h-5 w-5" />
                 <span>ahernruiz16@gmail.com</span>
    
              </a>
              <div className="flex items-center gap-3">
                  <span className="text-lg">📞</span>
                  <span>(530) 682-6772</span>
            </div>
          </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5"
          >
            <div className="rounded-[1.5rem] border border-white/10 bg-zinc-900 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                Current Technical Interests
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                Areas I’m Currently Exploring
              </h2> 

              <p className="mt-3 text-zinc-300">
                I’m most interested in hands-on engineering work where I can build,
                test, troubleshoot, and improve real hardware systems. I enjoy hardware
                bring-up, system debugging, sensor and actuator integration, and the process
                of turning early prototypes into reliable working systems.
              </p>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-white/5 p-4">
                  <h3 className="font-semibold text-white">
                    Industrial Automation & SCADA
                  </h3>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Interested in industrial monitoring systems, SCADA-style architectures,
                  PLC-style control logic, telemetry pipelines, and the way sensors and
                  machines are monitored and controlled in real-world environments.
                </p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4">
                  <h3 className="font-semibold text-white">
                    Embedded & Distributed Systems
                  </h3>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Exploring how microcontrollers, Raspberry Pi systems, networking, and
                  telemetry pipelines can connect physical hardware to dashboards,
                  automation scripts, storage systems, and remote monitoring tools.
                </p>
                </div>

                {/* //<div className="rounded-2xl bg-white/5 p-4"> */}
                  {/* <h3 className="font-semibold text-white">
                    Experimental Computing Projects
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    Interested in unconventional embedded applications including
                    automation servers, Raspberry Pi infrastructure, telemetry
                    systems, and experimental distributed compute concepts.
                  </p> */}
                <div className="rounded-2xl bg-white/5 p-4">
                  <h3 className="font-semibold text-white">
                    Hardware Testing & System Debugging
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    I enjoy hardware bring-up, debugging, wiring, prototyping, subsystem
                    integration, and testing. Some of my favorite parts of engineering are
                    troubleshooting physical systems, analyzing failures, validating behavior,
                    and iterating on real hardware until it works reliably.
                  </p>
                
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section
          id="projects"
          className="mx-auto max-w-6xl px-5 py-16"
        >
          <div className="mb-10 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
              Selected Work
            </p>

            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Projects I’ve built
            </h2>
          </div>
          

          <div className="grid gap-6">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05
                }}
                className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 md:grid-cols-[0.8fr_1.2fr]"
              >
               <div className="min-h-64 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-1 md:p-3">
                  <div className="mb-4 inline-flex rounded-2xl bg-cyan-400/10 p-3 text-cyan-200">
                    {project.icon}
                  </div>

                  <h3 className="text-2xl font-semibold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-zinc-400">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 leading-7 text-zinc-300">
                    {project.overview}
                  </p>

                  <ul className="mt-5 space-y-3 text-zinc-300">
                    {project.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300"
                      >
                        {tag}
                      </span>
                    
                    ))}
                  </div>
                  <button
                    onClick={() =>
                      setExpandedProject(expandedProject === project.title ? null : project.title)
                    }
                    className="mt-6 rounded-2xl bg-white px-5 py-3 font-medium text-zinc-950 hover:bg-zinc-200"
                  >
                    {expandedProject === project.title ? "Hide Details" : "View Details"}
                  </button>
                </div>
                {expandedProject === project.title && (
                      <div className="col-span-full mt-6 rounded-3xl border border-white/10 bg-zinc-950 p-5">                      <h4 className="text-xl font-semibold text-white">
                        Detailed Project Overview
                      </h4>

                      <p className="mt-4 whitespace-pre-line leading-7 text-zinc-300">
                         {project.details}
                      </p>

                     {project.gallery && project.gallery.length > 0 && (
                      <div className="mt-6 grid gap-4 md:grid-cols-2">
                        {project.gallery.map((image) => (
                          <img
                            key={image}
                            src={image}
                            alt={`${project.title} project image`}
                            className="h-64 w-full rounded-2xl object-contain bg-zinc-900"
                          />
                        ))}
                      </div>
                    )}

                        <div className="mt-6 flex flex-wrap gap-3">
                          {project.documentLink && (
                            <a
                              href={project.documentLink}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-2xl border border-white/15 px-5 py-3 text-white hover:bg-white/10"
                            >
                              {project.documentLabel}
                            </a>
                          )}
                        </div>
                    </div>
                  )}
              </motion.article>
              
            ))}
          </div>
        </section>
        <section id="skills" className="mx-auto max-w-6xl px-5 py-16">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
          Skills
        </p>

        <h2 className="mt-3 text-3xl font-bold text-white">
          Technical Skills
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="font-semibold text-white">Programming</h3>
            <p className="mt-3 text-zinc-300">
              C, C++, Python, Verilog, Bash, SQL, MATLAB
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="font-semibold text-white">Embedded Systems</h3>
            <p className="mt-3 text-zinc-300">
              PIC32, ESP32, Raspberry Pi, Arduino, GPIO, PWM, ADC, timers, interrupts
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="font-semibold text-white">Protocols</h3>
            <p className="mt-3 text-zinc-300">
              SPI, I2C, UART, MQTT, basic networking
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="font-semibold text-white">Hardware</h3>
            <p className="mt-3 text-zinc-300">
              Sensors, motors, servos, solenoids, stepper motors, motor drivers
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="font-semibold text-white">Debugging Tools</h3>
            <p className="mt-3 text-zinc-300">
              Oscilloscopes, logic analyzers, multimeters, serial debugging
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="font-semibold text-white">Design Tools</h3>
            <p className="mt-3 text-zinc-300">
              Vivado, LTspice, Fusion 360, Onshape, Git, Linux, VS Code
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="about" className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
        <div className="h-64 w-64 overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900">
          <img
            src="/profile.JPG"
            alt="Antonio Hernandez Ruiz"
            className="h-full w-full object-contain"
          /> 
        </div>

          <p className="mt-4 text-sm text-zinc-500">
            Robotics • Embedded Systems • Hardware Integration
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
            About Me
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white">
            I like building real systems that move, sense, and respond.
          </h2>

          <div className="mt-6 space-y-5 text-lg leading-8 text-zinc-300">
            <p>
              I’m a Computer Engineering graduate from UC Santa Cruz with a minor in
              Computer Science. My main interests are robotics, embedded systems,
              digital hardware, FPGA development, and hardware-software integration.
            </p>

            <p>
              I enjoy hands-on engineering work where I can build, test, debug, and
              improve physical systems. My projects have involved microcontrollers,
              sensors, motors, servos, solenoids, state machines, wiring, soldering,
              and system-level troubleshooting.
            </p>

            <p>
              What I bring to the table is a practical builder mindset. I’m
              comfortable working across software, electrical, and mechanical
              problems, and I like taking ideas from early prototypes to working
              demonstrations.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="resume" className="mx-auto max-w-6xl px-5 py-16">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
          Resume
        </p>

        <h2 className="mt-3 text-3xl font-bold text-white">
          Experience and Education
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="text-xl font-semibold text-white">
              UC Santa Cruz
            </h3>
            <p className="mt-2 text-zinc-400">
              B.S. Computer Engineering, Minor in Computer Science
            </p>
            <p className="mt-2 text-zinc-300">
              Focused on embedded systems, digital hardware, robotics, FPGA
              development, and hardware-software integration.
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="text-xl font-semibold text-white">
              UCSC PPDO Intern
            </h3>
            <p className="mt-2 text-zinc-400">
              Jan 2023 – June 2025
            </p>
            <p className="mt-2 text-zinc-300">
              Maintained engineering databases, organized project data, and
              interpreted architectural and electrical blueprints for documentation
              and design update workflows.
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="text-xl font-semibold text-white">
              Engineering / FPGA Experience
            </h3>
            <p className="mt-2 text-zinc-400">
              Verilog, RTL, testbenches, waveform analysis
            </p>
            <p className="mt-2 text-zinc-300">
              Designed and verified digital logic modules with emphasis on timing,
              correctness, FSM behavior, and debugging through simulation.
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-5">
            <h3 className="text-xl font-semibold text-white">
              Freelance PLC / Automation Work
            </h3>
            <p className="mt-2 text-zinc-400">
              June 2025 – Present
            </p>
            <p className="mt-2 text-zinc-300">
              Assisted with small automation tasks, basic PLC-style control logic,
              wiring troubleshooting, sensor behavior, and actuator testing.
            </p>
          </div>
        </div>

        <a
          href="/Antonio_Hernandez_Ruiz_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-medium text-zinc-950 hover:bg-zinc-200"
        >
          Open Full Resume <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </section>

    <section id="contact" className="mx-auto max-w-6xl px-5 py-16 pb-24">
      <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 to-white/[0.03] p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
          Contact
        </p>

        <h2 className="mt-3 text-3xl font-bold text-white">
          Let’s connect
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <a href="mailto:ahernruiz16@gmail.com" className="rounded-2xl bg-white/5 p-5 hover:bg-white/10">
            <p className="text-sm text-zinc-500">Email</p>
            <p className="mt-1 text-white">ahernruiz16@gmail.com</p>
          </a>

          <a href="tel:15306826772" className="rounded-2xl bg-white/5 p-5 hover:bg-white/10">
            <p className="text-sm text-zinc-500">Phone</p>
            <p className="mt-1 text-white">(530) 682-6772</p>
          </a>

          <a
            href="https://www.linkedin.com/in/antonio-hernandez-ruiz-8a7446247/"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-white/5 p-5 hover:bg-white/10"
          >
            <p className="text-sm text-zinc-500">LinkedIn</p>
            <p className="mt-1 text-white">Antonio Hernandez Ruiz</p>
          </a>

          <a
            href="https://github.com/YOUR_GITHUB_USERNAME"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-white/5 p-5 hover:bg-white/10"
          >
            <p className="text-sm text-zinc-500">GitHub</p>
            <p className="mt-1 text-white">GitHub Profile</p>
          </a>
        </div>
      </div>
    </section>
      </main>
    </div>
  );
}