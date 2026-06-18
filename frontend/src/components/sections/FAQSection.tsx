import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '../ui/accordion';

const faqs = [
  {
    question: "Do I need prior coding experience?",
    answer: "No prior experience needed! This workshop is designed for complete beginners. We start from scratch and progress at a comfortable pace."
  },
  {
    question: "What devices are required for the workshop?",
    answer: "You'll need a laptop or desktop computer with a stable internet connection. We provide all software (free) and detailed setup guides before the workshop begins."
  },
  {
    question: "How are the online sessions conducted?",
    answer: "Sessions run live via Zoom/Google Meet for 2 hours every weekday. All sessions are recorded and available for 6 months in case you miss one."
  },
  {
    question: "Is the ₹2,999 fee inclusive of all materials?",
    answer: "Yes! The fee covers all session access, digital learning materials, robot simulation tools, and your certificate of completion. No hidden charges."
  },
  {
    question: "What if my child needs extra help?",
    answer: "Our mentors hold 1-on-1 doubt-clearing sessions every Saturday for 2 hours. We also have an active WhatsApp group for peer learning."
  },
  {
    question: "Are there any assessments or exams?",
    answer: "No stressful exams! Instead, students complete a final project in Week 4 which they present to the group. This builds both tech skills and presentation confidence."
  }
];

export default function FAQSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0B0F1E]">
      <div className="section-container max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="section-badge">
            <span>❓</span> FAQ
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4">
            Got <span className="text-gradient-orange">Questions?</span>
          </h2>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`} 
              className="workshop-card border-none overflow-hidden rounded-xl bg-[#1A2235] px-6 py-2 transition-all data-[state=open]:border-l-4 data-[state=open]:border-orange-500 border-l-4 border-blue-500 shadow-sm"
            >
              <AccordionTrigger className="text-white hover:text-blue-400 hover:no-underline font-semibold text-lg py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#94A3B8] text-base leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Contact Prompt */}
        <div className="mt-12 text-center text-[#94A3B8]">
          <p>Still have questions?</p>
          <a href="mailto:cs24b1031@iiitr.ac.in" className="inline-flex items-center gap-2 mt-2 font-medium text-white hover:text-blue-400 transition-colors">
            <span>📧</span> cs24b1031@iiitr.ac.in
          </a>
        </div>
      </div>
    </section>
  );
}
