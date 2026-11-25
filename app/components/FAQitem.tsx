"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  number: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const answerId = `faq-answer-${number}`;

  return (
    <article className="border-b border-[#d6d5ce]">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={answerId}
        className="flex w-full items-center gap-4 py-5 text-left text-[#0a0a09] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b2881f] sm:py-6"
      >
        <span className="w-7 shrink-0 text-[0.63rem] font-medium tracking-wide text-[#77786f]">
          {number}
        </span>
        <span className="flex-1 text-[0.9rem] font-medium leading-6 sm:text-base">
          {question}
        </span>
        <span className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d6d5ce]">
          <ChevronDown
            aria-hidden="true"
            className={`transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
            size={15}
            strokeWidth={1.6}
          />
        </span>
      </button>
      <div
        id={answerId}
        hidden={!isOpen}
        className="pb-5 pl-11 pr-10 sm:pb-6"
      >
        <p className="max-w-2xl text-[0.82rem] leading-6 text-[#65655f]">
          {answer}
        </p>
      </div>
    </article>
  );
};

export default FAQItem;
