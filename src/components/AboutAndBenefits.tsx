"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import { motion } from "framer-motion";

const AboutAndBenefits = () => {
    const staffMembers = [
        {
            name: "Fizioterapeut Filan Fisteku",
            image: "/filani.jpg",
            description: "Specialist në terapi manuale dhe rehabilitim post-operator. Me mbi 15 vite përvojë në trajtimin e dhimbjeve shpinale dhe artikulare.",
            specialties: ["Terapi Manuale", "Rehabilitim Post-operator", "Kineziterapi", "Masažhe Terapeutike"],
            phone: "+383 44 123 123",
            email: "info@physio.com"
        },
         {
            name: "Fizioterapeut Filan Fisteku",
            image: "/filani.jpg",
            description: "Specialist në terapi manuale dhe rehabilitim post-operator. Me mbi 15 vite përvojë në trajtimin e dhimbjeve shpinale dhe artikulare.",
            specialties: ["Terapi Manuale", "Rehabilitim Post-operator", "Kineziterapi", "Masažhe Terapeutike"],
            phone: "+383 44 123 123",
            email: "info@physio.com"
        },
       {
            name: "Fizioterapeut Filan Fisteku",
            image: "/filani.jpg",
            description: "Specialist në terapi manuale dhe rehabilitim post-operator. Me mbi 15 vite përvojë në trajtimin e dhimbjeve shpinale dhe artikulare.",
            specialties: ["Terapi Manuale", "Rehabilitim Post-operator", "Kineziterapi", "Masažhe Terapeutike"],
            phone: "+383 44 123 123",
            email: "info@physio.com"
        }
     
        
    ];

    const benefits = [
        {
            icon: "mdi:calendar-clock",
            title: "Takime të Flekshme",
            description: "Programoni në oraret që ju përshtaten, duke përfshirë takime pas orarit të punës."
        },
        {
            icon: "mdi:file-document-edit",
            title: "Plan Individual",
            description: "Çdo plan trajtimi krijohet në bazë të nevojave specifike të pacientit."
        },
        {
            icon: "mdi:shield-check",
            title: "Siguri dhe Privatësi",
            description: "Garantojmë konfidencialitet të plotë dhe kujdes të sigurt."
        },
        {
            icon: "mdi:chart-timeline-variant",
            title: "Monitorim i Vazhdueshëm",
            description: "Ndiqim progresin tuaj dhe rregullojmë trajtimin sipas nevojës."
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <section
            id="about"
            className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white py-20 lg:py-28"
        >
            {/* Background decorative elements */}
            <div className="absolute top-20 left-0 w-72 h-72 bg-blue-200/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-0 w-96 h-96 bg-indigo-300/10 rounded-full blur-3xl"></div>
            
            <div className="container max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto mb-16 lg:mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full mb-6">
                        <Icon 
                            icon="mdi:account-group" 
                            className="text-2xl text-blue-700"
                        />
                        <span className="text-blue-800 font-medium text-sm tracking-wide uppercase">
                            EKIPA JONË
                        </span>
                    </div>
                    
                    <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-700">
                            Profesionistët Tanë
                        </span>
                        <br />
                        <span className="text-gray-800">që Jepin Kujdesin Më të Mirë</span>
                    </h2>
                    
                    <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                        Në Bio Center, kombinojmë ekspertizën e vjetër me teknologjinë më të fundit. 
                        Çdo anëtar i ekipit tonë është i përkushtuar për tju ndihmuar të arrini 
                        potencialin tuaj maksimal të lëvizshmërisë dhe shëndetit.
                    </p>
                </motion.div>

                {/* Staff Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid lg:grid-cols-3 gap-8 lg:gap-10 mb-20"
                >
                    {staffMembers.map((member, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="group relative"
                        >
                            {/* Card */}
                            <div className="relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200">
                                {/* Image Container with Gradient Overlay */}
                                <div className="relative h-80 overflow-hidden">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        priority={index < 2}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    
                                    {/* Role Badge */}
                                    <div className="absolute top-6 left-6">
                                        <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full">
                                            <span className="text-sm font-semibold text-blue-800">
                                                {member.name.split(" ")[0]}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Content */}
                                <div className="p-7 lg:p-8">
                                    <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">
                                        {member.name}
                                    </h3>
                                    
                                    <p className="text-gray-600 mb-5 leading-relaxed">
                                        {member.description}
                                    </p>
                                    
                                    {/* Specialties */}
                                    <div className="mb-6">
                                        <h4 className="text-blue-800 font-semibold mb-3 flex items-center gap-2">
                                            <Icon icon="mdi:certificate" className="text-lg" />
                                            Specialitete
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {member.specialties.map((specialty, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-full border border-blue-100"
                                                >
                                                    {specialty}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    {/* Contact Information */}
                                    <div className="space-y-3 pt-5 border-t border-gray-100">
                                        <a
                                            href={`tel:${member.phone.replace(/\s/g, '')}`}
                                            className="flex items-center gap-3 text-gray-700 hover:text-blue-700 transition-colors group/contact"
                                        >
                                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center group-hover/contact:bg-blue-200 transition-colors">
                                                <Icon icon="mdi:phone" className="text-blue-700 text-lg" />
                                            </div>
                                            <div>
                                                <span className="text-sm text-gray-500">Telefon</span>
                                                <p className="font-semibold">{member.phone}</p>
                                            </div>
                                        </a>
                                        
                                        <a
                                            href={`mailto:${member.email}`}
                                            className="flex items-center gap-3 text-gray-700 hover:text-blue-700 transition-colors group/contact"
                                        >
                                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center group-hover/contact:bg-blue-200 transition-colors">
                                                <Icon icon="mdi:email" className="text-blue-700 text-lg" />
                                            </div>
                                            <div>
                                                <span className="text-sm text-gray-500">Email</span>
                                                <p className="font-semibold truncate">{member.email}</p>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                                
                                {/* Hover Effect Line */}
                                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Benefits Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="bg-gradient-to-br from-white to-blue-50/50 rounded-3xl shadow-2xl overflow-hidden border border-blue-100"
                >
                    <div className="grid lg:grid-cols-2 gap-0">
                        {/* Left Column - Text */}
                        <div className="p-10 lg:p-14">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full mb-8">
                                <Icon icon="mdi:star-circle" className="text-blue-700" />
                                <span className="text-blue-800 font-medium">PËRFITIMET TONA</span>
                            </div>
                            
                            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                                Pse <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-700">
                                    Pacientët
                                </span> Na Zgjedhin?
                            </h3>
                            
                            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                                Ne nuk ofrojmë vetëm shërbime fizioterapeutike - ofrojmë një përvojë të plotë shëndetësore 
                                që fokusohet në nevojat tuaja individuale dhe rezultatet afatgjata.
                            </p>
                            
                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-6">
                                <div className="text-center">
                                    <div className="text-3xl lg:text-4xl font-bold text-blue-700 mb-2">15+</div>
                                    <div className="text-gray-600 font-medium">Vite Përvojë</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl lg:text-4xl font-bold text-blue-700 mb-2">1000+</div>
                                    <div className="text-gray-600 font-medium">Pacientë të Kënaqur</div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Right Column - Benefits Grid */}
                        <div className="bg-gradient-to-br from-blue-50/80 to-indigo-50/80 p-10 lg:p-14">
                            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                                {benefits.map((benefit, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        whileHover={{ y: -5 }}
                                        className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/50 hover:border-blue-200 hover:shadow-lg transition-all duration-300"
                                    >
                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center mb-4">
                                            <Icon icon={benefit.icon} className="text-white text-2xl" />
                                        </div>
                                        <h4 className="text-lg font-bold text-gray-900 mb-2">
                                            {benefit.title}
                                        </h4>
                                        <p className="text-gray-600">
                                            {benefit.description}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                            
                            {/* CTA */}
                            <div className="mt-10 p-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-white">
                                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <div>
                                        <h4 className="text-xl font-bold mb-1">Gati për të Filluar?</h4>
                                        <p className="text-blue-100">Rezervoni një konsultim falas sot</p>
                                    </div>
                                    <a
                                        href="#contact"
                                        className="px-8 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl"
                                    >
                                        Rezervo Tani
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Accreditation Badges */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mt-20 flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-80"
                >
                    <div className="flex items-center gap-3">
                        <Icon icon="mdi:shield-check" className="text-blue-600 text-3xl" />
                        <span className="text-gray-700 font-medium">Licencuar nga Ministria e Shëndetësisë</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Icon icon="mdi:certificate" className="text-blue-600 text-3xl" />
                        <span className="text-gray-700 font-medium">Certifikime Ndërkombëtare</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Icon icon="mdi:medical-bag" className="text-blue-600 text-3xl" />
                        <span className="text-gray-700 font-medium">Pajisje të Certifikuara EU</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutAndBenefits;