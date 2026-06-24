import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useInView } from "react-intersection-observer";
import { Mail, Github, Linkedin, CheckCircle, Send, AlertCircle, Loader } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
    const { t } = useTranslation();
    const formRef = useRef<HTMLFormElement>(null);
    const [titleRef, titleInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState<Status>("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("sending");
        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: form.name,
                    reply_to: form.email,
                    message: form.message,
                },
                { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
            );
            setStatus("sent");
            setForm({ name: "", email: "", message: "" });
            setTimeout(() => setStatus("idle"), 4000);
        } catch (err) {
            console.error("EmailJS error:", err);
            setStatus("error");
            setTimeout(() => setStatus("idle"), 4000);
        }
    };

    const contactLinks = [
        {
            icon: Mail,
            label: "ahmedsamir7685@gmail.com",
            href: "mailto:ahmedsamir7685@gmail.com",
            color: "#ea4335",
        },
        {
            icon: FaWhatsapp,
            label: "+20 122 676 4280",
            href: "https://wa.me/201226764280",
            color: "#25d366",
        },
        {
            icon: Github,
            label: "github.com/ahmed27698",
            href: "https://github.com/ahmed27698",
            color: "var(--accent)",
        },
        {
            icon: Linkedin,
            label: "linkedin.com/in/ahmed-samir",
            href: "https://www.linkedin.com/in/ahmed-samir-ab5566223/",
            color: "#0a66c2",
        },
    ];

    return (
        <section
            id="contact"
            style={{ padding: "120px 24px", background: "var(--bg-secondary)" }}
        >
            <div style={{ maxWidth: "900px", margin: "0 auto" }}>
                <motion.div
                    ref={titleRef}
                    initial={{ opacity: 0, y: 30 }}
                    animate={titleInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    style={{ textAlign: "center", marginBottom: "72px" }}
                >
                    <div
                        style={{
                            display: "inline-block",
                            background: "var(--surface)",
                            border: "1px solid var(--border)",
                            borderRadius: "100px",
                            padding: "4px 16px",
                            marginBottom: "20px",
                            fontSize: "0.8rem",
                            color: "var(--accent)",
                            fontWeight: "600",
                            letterSpacing: "0.05em",
                        }}
                    >
                        CONTACT
                    </div>
                    <h2
                        style={{
                            fontSize: "clamp(2rem, 4vw, 3rem)",
                            fontWeight: "800",
                            letterSpacing: "-0.03em",
                            color: "var(--text)",
                            marginBottom: "16px",
                        }}
                    >
                        {t("contact.title")}
                    </h2>
                    <p
                        style={{
                            fontSize: "1.05rem",
                            color: "var(--text-secondary)",
                            maxWidth: "500px",
                            margin: "0 auto",
                            lineHeight: "1.7",
                        }}
                    >
                        {t("contact.subtitle")}
                    </p>
                </motion.div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: "40px",
                    }}
                >
                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={titleInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
                        >
                            {[
                                { key: "name", type: "text", label: t("contact.name") },
                                { key: "email", type: "email", label: t("contact.email") },
                            ].map((field) => (
                                <div key={field.key}>
                                    <label
                                        style={{
                                            display: "block",
                                            fontSize: "0.85rem",
                                            fontWeight: "600",
                                            color: "var(--text-secondary)",
                                            marginBottom: "8px",
                                        }}
                                    >
                                        {field.label}
                                    </label>
                                    <input
                                        type={field.type}
                                        value={form[field.key as keyof typeof form]}
                                        onChange={(e) =>
                                            setForm((p) => ({ ...p, [field.key]: e.target.value }))
                                        }
                                        required
                                        disabled={status === "sending"}
                                        style={{
                                            width: "100%",
                                            background: "var(--surface)",
                                            border: "1px solid var(--border)",
                                            borderRadius: "12px",
                                            padding: "14px 16px",
                                            color: "var(--text)",
                                            fontSize: "0.95rem",
                                            outline: "none",
                                            opacity: status === "sending" ? 0.6 : 1,
                                        }}
                                        onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                                        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                                    />
                                </div>
                            ))}
                            <div>
                                <label
                                    style={{
                                        display: "block",
                                        fontSize: "0.85rem",
                                        fontWeight: "600",
                                        color: "var(--text-secondary)",
                                        marginBottom: "8px",
                                    }}
                                >
                                    {t("contact.message")}
                                </label>
                                <textarea
                                    value={form.message}
                                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                                    required
                                    rows={5}
                                    placeholder={t("contact.message")}
                                    disabled={status === "sending"}
                                    style={{
                                        width: "100%",
                                        background: "var(--surface)",
                                        border: "1px solid var(--border)",
                                        borderRadius: "12px",
                                        padding: "14px 16px",
                                        color: "var(--text)",
                                        fontSize: "0.95rem",
                                        outline: "none",
                                        resize: "vertical",
                                        fontFamily: "inherit",
                                        opacity: status === "sending" ? 0.6 : 1,
                                    }}
                                    onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                                    onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                                />
                            </div>

                            <motion.button
                                type="submit"
                                disabled={status === "sending" || status === "sent"}
                                whileHover={status === "idle" ? { scale: 1.02, boxShadow: "0 0 20px var(--glow)" } : {}}
                                whileTap={status === "idle" ? { scale: 0.98 } : {}}
                                style={{
                                    background:
                                        status === "sent" ? "#22c55e"
                                        : status === "error" ? "#ef4444"
                                        : "var(--accent)",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "12px",
                                    padding: "14px 24px",
                                    fontWeight: "700",
                                    fontSize: "0.95rem",
                                    cursor: status === "idle" ? "pointer" : "default",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "8px",
                                    transition: "background 0.3s",
                                }}
                            >
                                {status === "sending" && <><Loader size={18} style={{ animation: "spin 1s linear infinite" }} /> Sending...</>}
                                {status === "sent" && <><CheckCircle size={18} /> Message sent!</>}
                                {status === "error" && <><AlertCircle size={18} /> Failed, try again</>}
                                {status === "idle" && <><Send size={18} /> {t("contact.send")}</>}
                            </motion.button>

                            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
                        </form>
                    </motion.div>

                    {/* Contact info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={titleInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        style={{ display: "flex", flexDirection: "column", gap: "24px" }}
                    >
                        {/* Available badge */}
                        <div
                            style={{
                                background: "rgba(34,197,94,0.1)",
                                border: "1px solid rgba(34,197,94,0.3)",
                                borderRadius: "16px",
                                padding: "20px",
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                            }}
                        >
                            <motion.div
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                style={{
                                    width: "10px",
                                    height: "10px",
                                    borderRadius: "50%",
                                    background: "#22c55e",
                                    flexShrink: 0,
                                }}
                            />
                            <span style={{ fontSize: "0.9rem", fontWeight: "600", color: "#22c55e" }}>
                                {t("contact.available")}
                            </span>
                        </div>

                        <div>
                            <div
                                style={{
                                    fontSize: "0.85rem",
                                    color: "var(--text-muted)",
                                    marginBottom: "16px",
                                    fontWeight: "500",
                                }}
                            >
                                {t("contact.or")}
                            </div>
                            {contactLinks.map(({ icon: Icon, label, href, color }) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "12px",
                                        padding: "14px 16px",
                                        borderRadius: "12px",
                                        background: "var(--card)",
                                        border: "1px solid var(--border)",
                                        textDecoration: "none",
                                        color: "var(--text-secondary)",
                                        fontSize: "0.9rem",
                                        fontWeight: "500",
                                        marginBottom: "10px",
                                        transition: "all 0.2s",
                                    }}
                                    onMouseEnter={(e) => {
                                        const el = e.currentTarget as HTMLElement;
                                        el.style.borderColor = color;
                                        el.style.color = color;
                                        el.style.transform = "translateX(4px)";
                                    }}
                                    onMouseLeave={(e) => {
                                        const el = e.currentTarget as HTMLElement;
                                        el.style.borderColor = "var(--border)";
                                        el.style.color = "var(--text-secondary)";
                                        el.style.transform = "translateX(0)";
                                    }}
                                >
                                    <Icon size={18} />
                                    {label}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
