import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

interface ProductInfoProps {
  description: string;
  material: string;
  care: string;
}

export default function ProductInfo({ description, material, care }: ProductInfoProps) {
  return (
    <div className="bg-white p-6 rounded-lg border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <Tabs defaultValue="description" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-8">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="shipping">Shipping</TabsTrigger>
          <TabsTrigger value="returns">Returns</TabsTrigger>
          <TabsTrigger value="sustainability">Sustainability</TabsTrigger>
        </TabsList>
        
        <TabsContent value="description">
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-4">Product Details</h3>
              <p className="text-gray-700">{description}</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Material & Care</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Material</h4>
                  <p className="text-gray-700">{material}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Care Instructions</h4>
                  <p className="text-gray-700">{care}</p>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="shipping">
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-4">Shipping Information</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="font-bold">Standard Shipping:</span>
                  <span>3-5 business days</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">Express Shipping:</span>
                  <span>1-2 business days</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">International Shipping:</span>
                  <span>7-14 business days</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">Free Shipping:</span>
                  <span>On orders over $150</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Shipping Policy</h3>
              <ul className="space-y-3">
                <li>• Orders are processed within 1-2 business days</li>
                <li>• Tracking information is provided via email</li>
                <li>• International duties and taxes may apply</li>
                <li>• Signature may be required for high-value orders</li>
              </ul>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="returns">
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-4">Return Policy</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="font-bold">Return Window:</span>
                  <span>30 days from delivery</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">Condition:</span>
                  <span>Items must be unworn with original tags</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">Return Shipping:</span>
                  <span>Free for US customers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">Refund Time:</span>
                  <span>5-7 business days after receipt</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">How to Return</h3>
              <ol className="space-y-3 list-decimal list-inside">
                <li>Initiate return through your account</li>
                <li>Print return label</li>
                <li>Package items securely</li>
                <li>Drop off at carrier location</li>
              </ol>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="sustainability">
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-4">Our Commitment</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="font-bold">Materials:</span>
                  <span>Sustainable and eco-friendly fabrics</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">Production:</span>
                  <span>Ethical manufacturing practices</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">Packaging:</span>
                  <span>100% recyclable materials</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">Carbon Footprint:</span>
                  <span>Carbon-neutral shipping</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Sustainability Goals</h3>
              <ul className="space-y-3">
                <li>• Reduce water usage in production</li>
                <li>• Eliminate single-use plastics</li>
                <li>• Support fair trade practices</li>
                <li>• Implement circular fashion initiatives</li>
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
} 