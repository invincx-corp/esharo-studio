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
    <div className="flex items-center justify-center w-full my-8">
      <ol className="flex items-center w-full">
        {steps.map((step, i) => {
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          
          return (
            <li key={step.id} className={cn(
              "flex items-center",
              i < steps.length - 1 ? "w-full" : ""
            )}>
              <div className="flex flex-col items-center">
                <div className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full transition-colors border",
                  isCompleted ? "bg-primary border-primary" : 
                  isCurrent ? "bg-primary text-primary-foreground border-primary" : 
                  "bg-background border-border"
                )}>
                  {isCompleted ? (
                    <CheckCircle className="w-5 h-5 text-primary-foreground" />
                  ) : (
                    <span className={cn(
                      "text-sm font-medium",
                      isCurrent ? "text-primary-foreground" : "text-muted-foreground"
                    )}>
                      {step.id}
                    </span>
                  )}
                </div>
                <span className={cn(
                  "text-sm mt-1",
                  isCurrent ? "font-medium" : "text-muted-foreground"
                )}>
                  {step.name}
                </span>
              </div>
              
              {i < steps.length - 1 && (
                <div className={cn(
                  "w-full h-px mx-4",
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