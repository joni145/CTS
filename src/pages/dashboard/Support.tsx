import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Support() {
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Your query has been submitted. We'll get back to you soon!");
    setFormData({ subject: "", message: "" });
  };

  const faqs = [
    {
      question: "How do I apply for a test?",
      answer: "Navigate to the 'Apply for Test' section from the sidebar menu. Browse available tests, select the one you want to apply for, and click 'Apply Now'. Follow the instructions to complete your application."
    },
    {
      question: "When will I receive my roll number slip?",
      answer: "Once your application is approved, your roll number slip will be available in the 'Roll Number Slips' section. You'll also receive an email notification when it's ready to download."
    },
    {
      question: "How can I check my test results?",
      answer: "Go to the 'Results' section from the sidebar menu. All announced results will be displayed there. You can view detailed scorecards by clicking the 'View' button."
    },
    {
      question: "Can I edit my application after submission?",
      answer: "Applications cannot be edited after submission. Please ensure all information is correct before submitting. If you need to make changes, contact our support team immediately."
    },
    {
      question: "What documents do I need on test day?",
      answer: "You must bring: 1) Printed roll number slip, 2) Valid photo ID (CNIC or Passport), 3) Additional documents as specified in your test instructions. Arrive at least 30 minutes before the scheduled time."
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Help & Support</h2>
        <p className="text-muted-foreground">Get assistance with your queries</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <Phone className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Phone Support</CardTitle>
            <CardDescription>Call us for immediate assistance</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-semibold text-lg">+92 51 1234567</p>
            <p className="text-sm text-muted-foreground mt-1">Mon - Fri: 9 AM - 5 PM</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Mail className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Email Support</CardTitle>
            <CardDescription>Send us your queries via email</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-semibold">support@cts.gov.pk</p>
            <p className="text-sm text-muted-foreground mt-1">Response within 24 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <MessageSquare className="h-8 w-8 text-primary mb-2" />
            <CardTitle>Helpline</CardTitle>
            <CardDescription>General inquiries helpline</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-semibold text-lg">111-111-111</p>
            <p className="text-sm text-muted-foreground mt-1">Available 24/7</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Submit a Query</CardTitle>
            <CardDescription>Fill out the form and we'll get back to you</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="What is your query about?"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your issue or question in detail..."
                  rows={6}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Submit Query
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
            <CardDescription>Quick answers to common questions</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
