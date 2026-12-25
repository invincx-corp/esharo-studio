"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const sizeChart = {
  cargos: {
    men: {
      measurements: [
        { size: "28", waist: "28-29\"", hip: "37\"", inseam: "32\"" },
        { size: "30", waist: "30-31\"", hip: "39\"", inseam: "32\"" },
        { size: "32", waist: "32-33\"", hip: "41\"", inseam: "32\"" },
        { size: "34", waist: "34-35\"", hip: "43\"", inseam: "32\"" },
        { size: "36", waist: "36-37\"", hip: "45\"", inseam: "32\"" },
        { size: "38", waist: "38-39\"", hip: "47\"", inseam: "32\"" },
      ],
      modelInfo: {
        height: "6'0\"",
        weight: "170 lbs",
        wearing: "Size 32 (Male Fit)"
      }
    },
    women: {
      measurements: [
        { size: "24", waist: "24-25\"", hip: "34-35\"", inseam: "30\"" },
        { size: "26", waist: "26-27\"", hip: "36-37\"", inseam: "30\"" },
        { size: "28", waist: "28-29\"", hip: "38-39\"", inseam: "31\"" },
        { size: "30", waist: "30-31\"", hip: "40-41\"", inseam: "31\"" },
        { size: "32", waist: "32-33\"", hip: "42-43\"", inseam: "31\"" },
        { size: "34", waist: "34-35\"", hip: "44-45\"", inseam: "31\"" },
      ],
      modelInfo: {
        height: "5'7\"",
        weight: "128 lbs",
        wearing: "Size 26 (Female Fit)"
      }
    }
  },
  hoodies: {
    men: {
      measurements: [
        { size: "S", chest: "38-40\"", length: "27\"", sleeve: "25\"" },
        { size: "M", chest: "40-42\"", length: "28\"", sleeve: "26\"" },
        { size: "L", chest: "42-44\"", length: "29\"", sleeve: "27\"" },
        { size: "XL", chest: "44-46\"", length: "30\"", sleeve: "28\"" },
        { size: "XXL", chest: "46-48\"", length: "31\"", sleeve: "29\"" },
      ],
      modelInfo: {
        height: "6'0\"",
        weight: "170 lbs",
        wearing: "Size M (Male Fit)"
      }
    },
    women: {
      measurements: [
        { size: "XS", chest: "32-34\"", length: "24\"", sleeve: "22\"" },
        { size: "S", chest: "34-36\"", length: "25\"", sleeve: "23\"" },
        { size: "M", chest: "36-38\"", length: "26\"", sleeve: "24\"" },
        { size: "L", chest: "38-40\"", length: "27\"", sleeve: "25\"" },
        { size: "XL", chest: "40-42\"", length: "28\"", sleeve: "26\"" },
      ],
      modelInfo: {
        height: "5'7\"",
        weight: "128 lbs",
        wearing: "Size S (Female Fit)"
      }
    }
  }
};

export default function SizeGuide({ category }: { category: string }) {
  const [genderFit, setGenderFit] = useState<'men' | 'women'>('men');
  const normalizedCategory = category === 'cargos' || category === 'baggy-pants' || category === 'dungarees' ? 'cargos' : 'hoodies';
  const categoryChart = sizeChart[normalizedCategory];
  const activeChart = categoryChart[genderFit];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full border-2 border-black hover:bg-black hover:text-white text-xs sm:text-sm py-2">
          Size Guide (Unisex Fit)
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[94vw] max-w-3xl max-h-[85vh] overflow-y-auto p-3.5 xs:p-5 sm:p-6 bg-white border-3 sm:border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <DialogHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <DialogTitle className="text-xl sm:text-2xl font-bold">Unisex Sizing Guide</DialogTitle>
            <div className="inline-flex rounded-lg border-2 border-black p-0.5 bg-[#FFF7F0] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setGenderFit('men')}
                className={cn(
                  "px-3 py-1 text-xs font-black rounded-md transition-all",
                  genderFit === 'men' 
                    ? "bg-[#FFD93D] text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]" 
                    : "text-black/70 hover:text-black"
                )}
              >
                Male Measurements
              </button>
              <button
                type="button"
                onClick={() => setGenderFit('women')}
                className={cn(
                  "px-3 py-1 text-xs font-black rounded-md transition-all",
                  genderFit === 'women' 
                    ? "bg-[#FFD93D] text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]" 
                    : "text-black/70 hover:text-black"
                )}
              >
                Female Measurements
              </button>
            </div>
          </div>
        </DialogHeader>
        
        <Tabs defaultValue="measurements" className="w-full mt-4">
          <TabsList className="grid w-full grid-cols-3 h-auto gap-1 mb-4 sm:mb-8 bg-gray-100 p-1 rounded-lg">
            <TabsTrigger value="measurements" className="text-[11px] xs:text-xs sm:text-sm py-1.5 px-1 font-bold">Measurements</TabsTrigger>
            <TabsTrigger value="how-to-measure" className="text-[11px] xs:text-xs sm:text-sm py-1.5 px-1 font-bold">How to Measure</TabsTrigger>
            <TabsTrigger value="fit-guide" className="text-[11px] xs:text-xs sm:text-sm py-1.5 px-1 font-bold">Fit Guide</TabsTrigger>
          </TabsList>
          
          <TabsContent value="measurements">
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-gray-50 p-3 sm:p-4 rounded-lg border-2 border-black">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-sm sm:text-base">
                    Model Reference ({genderFit === 'men' ? 'Male Model' : 'Female Model'})
                  </h3>
                  <span className="text-xs bg-[#FFD93D] border border-black font-bold px-2 py-0.5 rounded-full">
                    {genderFit === 'men' ? 'Male Proportions' : 'Female Proportions'}
                  </span>
                </div>
                <div className="grid grid-cols-1 xs:grid-cols-3 gap-2 sm:gap-4">
                  <div>
                    <p className="text-xs text-gray-600">Height</p>
                    <p className="font-medium text-xs sm:text-sm">{activeChart.modelInfo.height}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Weight</p>
                    <p className="font-medium text-xs sm:text-sm">{activeChart.modelInfo.weight}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Wearing</p>
                    <p className="font-medium text-xs sm:text-sm">{activeChart.modelInfo.wearing}</p>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto w-full">
                <table className="w-full border-collapse text-xs sm:text-sm min-w-[240px]">
                  <thead>
                    <tr className="bg-black text-white">
                      <th className="p-2 sm:p-3 text-left">
                        {genderFit === 'men' ? 'Male Size' : 'Female Size'}
                      </th>
                      {Object.keys(activeChart.measurements[0]).filter(key => key !== 'size').map(key => (
                        <th key={key} className="p-2 sm:p-3 text-left">{key.charAt(0).toUpperCase() + key.slice(1)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeChart.measurements.map((row, i) => (
                      <tr key={row.size} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="p-2 sm:p-3 font-bold text-black">{row.size}</td>
                        {Object.entries(row).filter(([key]) => key !== 'size').map(([key, value]) => (
                          <td key={key} className="p-2 sm:p-3">{value}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="how-to-measure">
            <div className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-gray-50 p-3 sm:p-4 rounded-lg border-2 border-black">
                  <h3 className="font-bold text-sm sm:text-base mb-2 sm:mb-4">How to Measure</h3>
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">1.</span>
                      <span>Use a flexible measuring tape.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">2.</span>
                      <span>Stand upright and relaxed.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">3.</span>
                      <span>Keep the tape parallel to the floor without pulling tight.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">4.</span>
                      <span>For relaxed oversized streetwear stacking, size up one tier.</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-3 sm:p-4 rounded-lg border-2 border-black">
                  <h3 className="font-bold text-sm sm:text-base mb-2 sm:mb-4">Key Dimensions</h3>
                  <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                    {normalizedCategory === 'cargos' ? (
                      <>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Waist:</span>
                          <span>Measure around your natural waistline where pants comfortably sit.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Hip:</span>
                          <span>Measure around the fullest part of your hips.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Inseam:</span>
                          <span>Measure from the crotch point down to the bottom ankle hem.</span>
                        </li>
                      </>
                    ) : (
                      <>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Chest:</span>
                          <span>Measure under arms around the fullest part of your chest.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Length:</span>
                          <span>Measure from highest shoulder point down to bottom hem.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Sleeve:</span>
                          <span>Measure from shoulder seam to wrist cuff.</span>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="fit-guide">
            <div className="space-y-4 bg-gray-50 p-4 rounded-lg border-2 border-black">
              <h3 className="font-bold text-sm sm:text-base">Unisex Architectural Fit Philosophy</h3>
              <p className="text-xs sm:text-sm text-black/80 leading-relaxed">
                Esharo garments are intentionally cut with drop shoulders, articulated knees, and modular drape. Every piece is engineered for both male and female frames without altering the signature brutalist proportions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-white rounded border border-black">
                  <h4 className="font-black text-xs uppercase mb-1">For Male Customers</h4>
                  <p className="text-xs text-gray-700">Choose your standard size for a relaxed tailored drape, or size up for an exaggerated street oversized silhouette.</p>
                </div>
                <div className="p-3 bg-white rounded border border-black">
                  <h4 className="font-black text-xs uppercase mb-1">For Female Customers</h4>
                  <p className="text-xs text-gray-700">Choose your standard female size for a boxy streetwear fit, or size down if you prefer a closer, structured fit.</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
