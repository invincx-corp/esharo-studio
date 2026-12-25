"use client";

import { cn } from "@/lib/utils";
import { CheckCircle } from "lucide-react";

interface CheckoutStepsProps {
  currentStep: number;
}

const steps = [
  { id: 1, name: "Shipping" },
  { id: 2, name: "Payment" },
  { id: 3, name: "Confirmation" }
];

export function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  return (
    <div className="flex items-center justify-center w-full my-4 sm:my-8 px-1">
      <ol className="flex items-center w-full">
        {steps.map((step, i) => {
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          
          return (
            <li key={step.id} className={cn(
              "flex items-center",
              i < steps.length - 1 ? "w-full" : ""
            )}>
              <div className="flex flex-col items-center flex-shrink-0">
                <div className={cn(
                  "flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full transition-colors border",
                  isCompleted ? "bg-primary border-primary" : 
                  isCurrent ? "bg-primary text-primary-foreground border-primary" : 
                  "bg-background border-border"
                )}>
                  {isCompleted ? (
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
                  ) : (
                    <span className={cn(
                      "text-xs sm:text-sm font-medium",
                      isCurrent ? "text-primary-foreground" : "text-muted-foreground"
                    )}>
                      {step.id}
                    </span>
                  )}
                </div>
                <span className={cn(
                  "text-[10px] xs:text-xs sm:text-sm mt-1 text-center font-bold",
                  isCurrent ? "text-black" : "text-muted-foreground"
                )}>
                  {step.name}
                </span>
              </div>
              
              {i < steps.length - 1 && (
                <div className={cn(
                  "w-full h-px mx-1 xs:mx-2 sm:mx-4",
                  currentStep > i + 1 ? "bg-primary" : "bg-border"
                )}></div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
