import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

const sizeChart = {
  cargos: {
    measurements: [
      { size: "28", waist: "28\"", hip: "38\"", inseam: "32\"" },
      { size: "30", waist: "30\"", hip: "40\"", inseam: "32\"" },
      { size: "32", waist: "32\"", hip: "42\"", inseam: "32\"" },
      { size: "34", waist: "34\"", hip: "44\"", inseam: "32\"" },
      { size: "36", waist: "36\"", hip: "46\"", inseam: "32\"" },
      { size: "38", waist: "38\"", hip: "48\"", inseam: "32\"" },
    ],
    modelInfo: {
      height: "6'0\"",
      weight: "170 lbs",
      wearing: "Size 32"
    }
  },
  hoodies: {
    measurements: [
      { size: "S", chest: "38\"", length: "26\"", sleeve: "24\"" },
      { size: "M", chest: "40\"", length: "27\"", sleeve: "25\"" },
      { size: "L", chest: "42\"", length: "28\"", sleeve: "26\"" },
      { size: "XL", chest: "44\"", length: "29\"", sleeve: "27\"" },
      { size: "XXL", chest: "46\"", length: "30\"", sleeve: "28\"" },
    ],
    modelInfo: {
      height: "6'0\"",
      weight: "170 lbs",
      wearing: "Size M"
    }
  }
};

export default function SizeGuide({ category }: { category: 'hoodies' | 'cargos' }) {
  const chart = sizeChart[category];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full border-2 border-black hover:bg-black hover:text-white">
          Size Guide
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Size Guide</DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="measurements" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="measurements">Measurements</TabsTrigger>
            <TabsTrigger value="how-to-measure">How to Measure</TabsTrigger>
            <TabsTrigger value="fit-guide">Fit Guide</TabsTrigger>
          </TabsList>
          
          <TabsContent value="measurements">
            <div className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-lg border-2 border-black">
                <h3 className="font-bold mb-4">Model Information</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Height</p>
                    <p className="font-medium">{chart.modelInfo.height}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Weight</p>
                    <p className="font-medium">{chart.modelInfo.weight}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Wearing</p>
                    <p className="font-medium">{chart.modelInfo.wearing}</p>
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-black text-white">
                      <th className="p-3 text-left">Size</th>
                      {Object.keys(chart.measurements[0]).filter(key => key !== 'size').map(key => (
                        <th key={key} className="p-3 text-left">{key.charAt(0).toUpperCase() + key.slice(1)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {chart.measurements.map((row, i) => (
                      <tr key={row.size} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="p-3 font-medium">{row.size}</td>
                        {Object.entries(row).filter(([key]) => key !== 'size').map(([key, value]) => (
                          <td key={key} className="p-3">{value}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="how-to-measure">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg border-2 border-black">
                  <h3 className="font-bold mb-4">How to Measure</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">1.</span>
                      <span>Use a soft measuring tape</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">2.</span>
                      <span>Measure over your undergarments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">3.</span>
                      <span>Keep the tape measure straight but not tight</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">4.</span>
                      <span>Take measurements in inches</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border-2 border-black">
                  <h3 className="font-bold mb-4">Key Measurements</h3>
                  <ul className="space-y-3">
                    {category === 'cargos' ? (
                      <>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Waist:</span>
                          <span>Measure around your natural waistline</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Hip:</span>
                          <span>Measure around the fullest part of your hips</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Inseam:</span>
                          <span>Measure from crotch to desired length</span>
                        </li>
                      </>
                    ) : (
                      <>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Chest:</span>
                          <span>Measure around the fullest part of your chest</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Length:</span>
                          <span>Measure from shoulder to desired length</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">Sleeve:</span>
                          <span>Measure from shoulder to desired sleeve length</span>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="fit-guide">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg border-2 border-black">
                  <h3 className="font-bold mb-4">Fit Guide</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">Regular Fit:</span>
                      <span>Classic fit with room to move</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">Slim Fit:</span>
                      <span>Tailored fit with a modern silhouette</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">Oversized:</span>
                      <span>Relaxed fit with extra room</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg border-2 border-black">
                  <h3 className="font-bold mb-4">Care Instructions</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">Washing:</span>
                      <span>Machine wash cold, gentle cycle</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">Drying:</span>
                      <span>Tumble dry low or air dry</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">Ironing:</span>
                      <span>Low heat if needed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
} 