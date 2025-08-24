import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Plus, 
  Search, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar,
  FileText,
  Activity,
  Heart,
  Thermometer,
  Activity as PulseIcon,
  Weight
} from "lucide-react"
import { usePatients } from "@/hooks/usePatients"
import { useToast } from "@/hooks/use-toast"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"

export default function Patients() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    date_of_birth: "",
    gender: "",
    address: "",
    emergency_contact: "",
    emergency_phone: "",
    medical_history: "",
    allergies: "",
    // New medical fields
    weight_kg: "",
    hospital: "",
    chief_complaint: "",
    diagnosis: "",
    drug_history: "",
    past_anesthesia_history: "",
    // Vital signs
    temperature: "",
    pulse: "",
    blood_pressure: "",
    respiration: "",
    // Laboratory values
    hemoglobin: "",
    blood_group: "",
    total_count: "",
    platelets: "",
    bleeding_time: "",
    clotting_time: "",
    prothrombin_time: "",
    urine_albumin: "",
    urine_sugar: "",
    random_blood_sugar: "",
    post_prandial_blood_sugar: "",
    blood_urea: "",
    serum_creatinine: "",
    serum_sodium: "",
    serum_potassium: "",
    serum_chloride: "",
    serum_bilirubin_total: "",
    serum_bilirubin_indirect: "",
    serum_bilirubin_direct: "",
    serum_gpt: "",
    serum_got: "",
    serum_alkaline_phosphatase: "",
    serum_protein_total: "",
    serum_protein_albumin: "",
    serum_protein_globulin: "",
    // Systemic examination
    respiratory_system: "",
    cardiovascular_system: "",
    per_abdomen: "",
    central_nervous_system: "",
    asa_classification: "",
    // Additional investigations
    ecg: "",
    chest_xray: "",
    other_investigations: ""
  })

  const { patients, loading, addPatient } = usePatients()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Clean and validate form data before submission
    const cleanedFormData = {
      ...formData,
      // Convert empty strings to null for numeric fields
      weight_kg: formData.weight_kg === "" ? null : parseFloat(formData.weight_kg),
      temperature: formData.temperature === "" ? null : parseFloat(formData.temperature),
      pulse: formData.pulse === "" ? null : parseInt(formData.pulse),
      respiration: formData.respiration === "" ? null : parseInt(formData.respiration),
      hemoglobin: formData.hemoglobin === "" ? null : parseFloat(formData.hemoglobin),
      random_blood_sugar: formData.random_blood_sugar === "" ? null : parseInt(formData.random_blood_sugar),
      post_prandial_blood_sugar: formData.post_prandial_blood_sugar === "" ? null : parseInt(formData.post_prandial_blood_sugar),
      blood_urea: formData.blood_urea === "" ? null : parseInt(formData.blood_urea),
      serum_creatinine: formData.serum_creatinine === "" ? null : parseFloat(formData.serum_creatinine),
      serum_sodium: formData.serum_sodium === "" ? null : parseInt(formData.serum_sodium),
      serum_potassium: formData.serum_potassium === "" ? null : parseFloat(formData.serum_potassium),
      serum_chloride: formData.serum_chloride === "" ? null : parseInt(formData.serum_chloride),
      serum_bilirubin_total: formData.serum_bilirubin_total === "" ? null : parseFloat(formData.serum_bilirubin_total),
      serum_bilirubin_indirect: formData.serum_bilirubin_indirect === "" ? null : parseFloat(formData.serum_bilirubin_indirect),
      serum_bilirubin_direct: formData.serum_bilirubin_direct === "" ? null : parseFloat(formData.serum_bilirubin_direct),
      serum_gpt: formData.serum_gpt === "" ? null : parseInt(formData.serum_gpt),
      serum_got: formData.serum_got === "" ? null : parseInt(formData.serum_got),
      serum_alkaline_phosphatase: formData.serum_alkaline_phosphatase === "" ? null : parseInt(formData.serum_alkaline_phosphatase),
      serum_protein_total: formData.serum_protein_total === "" ? null : parseFloat(formData.serum_protein_total),
      serum_protein_albumin: formData.serum_protein_albumin === "" ? null : parseFloat(formData.serum_protein_albumin),
      serum_protein_globulin: formData.serum_protein_globulin === "" ? null : parseFloat(formData.serum_protein_globulin),
      // Convert empty strings to null for text fields that might be optional
      hospital: formData.hospital === "" ? null : formData.hospital,
      chief_complaint: formData.chief_complaint === "" ? null : formData.chief_complaint,
      diagnosis: formData.diagnosis === "" ? null : formData.diagnosis,
      drug_history: formData.drug_history === "" ? null : formData.drug_history,
      past_anesthesia_history: formData.past_anesthesia_history === "" ? null : formData.past_anesthesia_history,
      allergies: formData.allergies === "" ? null : formData.allergies,
      blood_pressure: formData.blood_pressure === "" ? null : formData.blood_pressure,
      blood_group: formData.blood_group === "" ? null : formData.blood_group,
      total_count: formData.total_count === "" ? null : formData.total_count,
      platelets: formData.platelets === "" ? null : formData.platelets,
      bleeding_time: formData.bleeding_time === "" ? null : formData.bleeding_time,
      clotting_time: formData.clotting_time === "" ? null : formData.clotting_time,
      prothrombin_time: formData.prothrombin_time === "" ? null : formData.prothrombin_time,
      urine_albumin: formData.urine_albumin === "" ? null : formData.urine_albumin,
      urine_sugar: formData.urine_sugar === "" ? null : formData.urine_sugar,
      respiratory_system: formData.respiratory_system === "" ? null : formData.respiratory_system,
      cardiovascular_system: formData.cardiovascular_system === "" ? null : formData.cardiovascular_system,
      per_abdomen: formData.per_abdomen === "" ? null : formData.per_abdomen,
      central_nervous_system: formData.central_nervous_system === "" ? null : formData.central_nervous_system,
      asa_classification: formData.asa_classification === "" ? null : formData.asa_classification,
      ecg: formData.ecg === "" ? null : formData.ecg,
      chest_xray: formData.chest_xray === "" ? null : formData.chest_xray,
      other_investigations: formData.other_investigations === "" ? null : formData.other_investigations,
    }

    try {
      await addPatient(cleanedFormData)
      setFormData({
        full_name: "",
        phone: "",
        email: "",
        date_of_birth: "",
        gender: "",
        address: "",
        emergency_contact: "",
        emergency_phone: "",
        medical_history: "",
        allergies: "",
        weight_kg: "",
        hospital: "",
        chief_complaint: "",
        diagnosis: "",
        drug_history: "",
        past_anesthesia_history: "",
        temperature: "",
        pulse: "",
        blood_pressure: "",
        respiration: "",
        hemoglobin: "",
        blood_group: "",
        total_count: "",
        platelets: "",
        bleeding_time: "",
        clotting_time: "",
        prothrombin_time: "",
        urine_albumin: "",
        urine_sugar: "",
        random_blood_sugar: "",
        post_prandial_blood_sugar: "",
        blood_urea: "",
        serum_creatinine: "",
        serum_sodium: "",
        serum_potassium: "",
        serum_chloride: "",
        serum_bilirubin_total: "",
        serum_bilirubin_indirect: "",
        serum_bilirubin_direct: "",
        serum_gpt: "",
        serum_got: "",
        serum_alkaline_phosphatase: "",
        serum_protein_total: "",
        serum_protein_albumin: "",
        serum_protein_globulin: "",
        respiratory_system: "",
        cardiovascular_system: "",
        per_abdomen: "",
        central_nervous_system: "",
        asa_classification: "",
        ecg: "",
        chest_xray: "",
        other_investigations: ""
      })
      setIsDialogOpen(false)
      toast({
        title: "Patient Added",
        description: "The patient has been added successfully."
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add patient. Please try again.",
        variant: "destructive"
      })
    }
  }

  const filteredPatients = patients.filter(patient =>
    patient.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Title and New Patient button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Patients</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage your patients</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto h-10 sm:h-12 text-sm sm:text-base flex items-center justify-center mt-2 sm:mt-0">
              <Plus className="h-4 w-4 mr-2" />
              Add Patient
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Patient</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Basic Information</h3>
                <div>
                  <Label htmlFor="full_name">Full Name *</Label>
                  <Input 
                    id="full_name" 
                    placeholder="Enter patient name" 
                    value={formData.full_name}
                    onChange={(e) => setFormData(prev => ({...prev, full_name: e.target.value}))}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date_of_birth">Date of Birth</Label>
                    <Input 
                      id="date_of_birth" 
                      type="date" 
                      value={formData.date_of_birth}
                      onChange={(e) => setFormData(prev => ({...prev, date_of_birth: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gender">Gender</Label>
                    <Input 
                      id="gender" 
                      placeholder="Gender" 
                      value={formData.gender}
                      onChange={(e) => setFormData(prev => ({...prev, gender: e.target.value}))}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="weight_kg">Weight (Kg)</Label>
                    <Input 
                      id="weight_kg" 
                      type="number" 
                      min="1"
                      max="500"
                      step="0.1"
                      placeholder="Weight in kg" 
                      value={formData.weight_kg}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value === "" || (parseFloat(value) >= 1 && parseFloat(value) <= 500)) {
                          setFormData(prev => ({...prev, weight_kg: value}))
                        }
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor="hospital">Hospital</Label>
                    <Input 
                      id="hospital" 
                      placeholder="Hospital name" 
                      value={formData.hospital}
                      onChange={(e) => setFormData(prev => ({...prev, hospital: e.target.value}))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input 
                    id="phone" 
                    placeholder="+91 xxxxx xxxxx" 
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="email@example.com" 
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input 
                    id="address" 
                    placeholder="Full address" 
                    value={formData.address}
                    onChange={(e) => setFormData(prev => ({...prev, address: e.target.value}))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="emergency_contact">Emergency Contact</Label>
                    <Input 
                      id="emergency_contact" 
                      placeholder="Emergency contact name" 
                      value={formData.emergency_contact}
                      onChange={(e) => setFormData(prev => ({...prev, emergency_contact: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="emergency_phone">Emergency Phone</Label>
                    <Input 
                      id="emergency_phone" 
                      placeholder="Emergency phone number" 
                      value={formData.emergency_phone}
                      onChange={(e) => setFormData(prev => ({...prev, emergency_phone: e.target.value}))}
                    />
                  </div>
                </div>
              </div>

              {/* Clinical Information Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Clinical Information</h3>
                <div>
                  <Label htmlFor="chief_complaint">Chief Complaint</Label>
                  <Textarea 
                    id="chief_complaint" 
                    placeholder="Primary reason for visit" 
                    value={formData.chief_complaint}
                    onChange={(e) => setFormData(prev => ({...prev, chief_complaint: e.target.value}))}
                  />
                </div>
                <div>
                  <Label htmlFor="diagnosis">Diagnosis</Label>
                  <Textarea 
                    id="diagnosis" 
                    placeholder="Clinical diagnosis" 
                    value={formData.diagnosis}
                    onChange={(e) => setFormData(prev => ({...prev, diagnosis: e.target.value}))}
                  />
                </div>
                <div>
                  <Label htmlFor="medical_history">Medical History</Label>
                  <Textarea 
                    id="medical_history" 
                    placeholder="Past medical history" 
                    value={formData.medical_history}
                    onChange={(e) => setFormData(prev => ({...prev, medical_history: e.target.value}))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="drug_history">Drug History</Label>
                    <Textarea 
                      id="drug_history" 
                      placeholder="Current medications and history" 
                      value={formData.drug_history}
                      onChange={(e) => setFormData(prev => ({...prev, drug_history: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="past_anesthesia_history">Past Anesthesia History</Label>
                    <Textarea 
                      id="past_anesthesia_history" 
                      placeholder="Previous anesthesia experiences" 
                      value={formData.past_anesthesia_history}
                      onChange={(e) => setFormData(prev => ({...prev, past_anesthesia_history: e.target.value}))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="allergies">Allergies</Label>
                  <Textarea 
                    id="allergies" 
                    placeholder="Known allergies and reactions" 
                    value={formData.allergies}
                    onChange={(e) => setFormData(prev => ({...prev, allergies: e.target.value}))}
                  />
                </div>
              </div>

              {/* Vital Signs Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Vital Signs</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="temperature">Temperature (°C)</Label>
                    <Input 
                      id="temperature" 
                      type="number" 
                      step="0.1"
                      min="30"
                      max="45"
                      placeholder="36.5" 
                      value={formData.temperature}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value === "" || (parseFloat(value) >= 30 && parseFloat(value) <= 45)) {
                          setFormData(prev => ({...prev, temperature: value}))
                        }
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor="pulse">Pulse (bpm)</Label>
                    <Input 
                      id="pulse" 
                      type="number" 
                      min="40"
                      max="200"
                      placeholder="72" 
                      value={formData.pulse}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value === "" || (parseInt(value) >= 40 && parseInt(value) <= 200)) {
                          setFormData(prev => ({...prev, pulse: value}))
                        }
                      }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="blood_pressure">Blood Pressure (mmHg)</Label>
                    <Input 
                      id="blood_pressure" 
                      placeholder="120/80" 
                      value={formData.blood_pressure}
                      onChange={(e) => setFormData(prev => ({...prev, blood_pressure: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="respiration">Respiration (per min)</Label>
                    <Input 
                      id="respiration" 
                      type="number" 
                      min="8"
                      max="50"
                      placeholder="16" 
                      value={formData.respiration}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value === "" || (parseInt(value) >= 8 && parseInt(value) <= 50)) {
                          setFormData(prev => ({...prev, respiration: value}))
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Laboratory Values Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Laboratory Values</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="hemoglobin">Hb%</Label>
                    <Input 
                      id="hemoglobin" 
                      type="number" 
                      step="0.1"
                      placeholder="12.5" 
                      value={formData.hemoglobin}
                      onChange={(e) => setFormData(prev => ({...prev, hemoglobin: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="blood_group">Blood Group</Label>
                    <Input 
                      id="blood_group" 
                      placeholder="A+" 
                      value={formData.blood_group}
                      onChange={(e) => setFormData(prev => ({...prev, blood_group: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="total_count">TC</Label>
                    <Input 
                      id="total_count" 
                      placeholder="8000" 
                      value={formData.total_count}
                      onChange={(e) => setFormData(prev => ({...prev, total_count: e.target.value}))}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="platelets">Platelets</Label>
                    <Input 
                      id="platelets" 
                      placeholder="250000" 
                      value={formData.platelets}
                      onChange={(e) => setFormData(prev => ({...prev, platelets: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="random_blood_sugar">RBS (mg/dL)</Label>
                    <Input 
                      id="random_blood_sugar" 
                      type="number" 
                      placeholder="100" 
                      value={formData.random_blood_sugar}
                      onChange={(e) => setFormData(prev => ({...prev, random_blood_sugar: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="blood_urea">Blood Urea (mg/dL)</Label>
                    <Input 
                      id="blood_urea" 
                      type="number" 
                      placeholder="20" 
                      value={formData.blood_urea}
                      onChange={(e) => setFormData(prev => ({...prev, blood_urea: e.target.value}))}
                    />
                  </div>
                </div>
              </div>

              {/* Systemic Examination Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Systemic Examination</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="respiratory_system">Respiratory System</Label>
                    <Textarea 
                      id="respiratory_system" 
                      placeholder="RS examination findings" 
                      value={formData.respiratory_system}
                      onChange={(e) => setFormData(prev => ({...prev, respiratory_system: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="cardiovascular_system">Cardiovascular System</Label>
                    <Textarea 
                      id="cardiovascular_system" 
                      placeholder="CVS examination findings" 
                      value={formData.cardiovascular_system}
                      onChange={(e) => setFormData(prev => ({...prev, cardiovascular_system: e.target.value}))}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="per_abdomen">Per Abdomen</Label>
                    <Textarea 
                      id="per_abdomen" 
                      placeholder="Abdominal examination findings" 
                      value={formData.per_abdomen}
                      onChange={(e) => setFormData(prev => ({...prev, per_abdomen: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="central_nervous_system">Central Nervous System</Label>
                    <Textarea 
                      id="central_nervous_system" 
                      placeholder="CNS examination findings" 
                      value={formData.central_nervous_system}
                      onChange={(e) => setFormData(prev => ({...prev, central_nervous_system: e.target.value}))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="asa_classification">ASA Classification</Label>
                  <Input 
                    id="asa_classification" 
                    placeholder="I, II, III, IV, or V" 
                    value={formData.asa_classification}
                    onChange={(e) => setFormData(prev => ({...prev, asa_classification: e.target.value}))}
                  />
                </div>
              </div>

              {/* Additional Investigations Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2">Additional Investigations</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="ecg">ECG</Label>
                    <Textarea 
                      id="ecg" 
                      placeholder="ECG findings" 
                      value={formData.ecg}
                      onChange={(e) => setFormData(prev => ({...prev, ecg: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="chest_xray">Chest X-Ray</Label>
                    <Textarea 
                      id="chest_xray" 
                      placeholder="Chest X-Ray findings" 
                      value={formData.chest_xray}
                      onChange={(e) => setFormData(prev => ({...prev, chest_xray: e.target.value}))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="other_investigations">Other Investigations</Label>
                  <Textarea 
                    id="other_investigations" 
                    placeholder="Additional investigation results" 
                    value={formData.other_investigations}
                    onChange={(e) => setFormData(prev => ({...prev, other_investigations: e.target.value}))}
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? "Adding..." : "Add Patient"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search patients..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Patients List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-6">
        {loading ? (
          <div className="col-span-full text-center py-2 sm:py-8">Loading patients...</div>
        ) : filteredPatients.length === 0 ? (
          <div className="col-span-full text-center py-2 sm:py-8 text-muted-foreground">
            No patients found. Add your first patient to get started.
          </div>
        ) : (
          filteredPatients.map((patient) => (
            <Card key={patient.id} className="hover:shadow-md transition-shadow cursor-pointer w-full" onClick={() => setSelectedPatient(patient)}>
              <CardContent className="p-3 sm:p-6">
                <div className="flex items-center gap-2 sm:gap-4 mb-2 sm:mb-4">
                  <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
                    <AvatarFallback>
                      {patient.full_name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-base sm:text-lg">{patient.full_name}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {patient.date_of_birth && new Date().getFullYear() - new Date(patient.date_of_birth).getFullYear()} years
                      {patient.gender && `, ${patient.gender}`}
                    </p>
                  </div>
                </div>
                <div className="space-y-1 sm:space-y-2">
                  <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{patient.phone}</span>
                  </div>
                  {patient.weight_kg && (
                    <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                      <Weight className="h-4 w-4 text-muted-foreground" />
                      <span>{patient.weight_kg} kg</span>
                    </div>
                  )}
                  {patient.blood_group && (
                    <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                      <Activity className="h-4 w-4 text-muted-foreground" />
                      <span>Blood: {patient.blood_group}</span>
                    </div>
                  )}
                  {patient.asa_classification && (
                    <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span>ASA: {patient.asa_classification}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Added: {new Date(patient.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Patient Details Modal */}
      {selectedPatient && (
        <Dialog open={!!selectedPatient} onOpenChange={() => setSelectedPatient(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedPatient.full_name}</DialogTitle>
            </DialogHeader>
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="details">Basic Info</TabsTrigger>
                <TabsTrigger value="medical">Medical</TabsTrigger>
                <TabsTrigger value="vitals">Vitals & Labs</TabsTrigger>
                <TabsTrigger value="examination">Examination</TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Date of Birth</Label>
                    <p className="text-sm">{selectedPatient.date_of_birth || 'Not provided'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Gender</Label>
                    <p className="text-sm">{selectedPatient.gender || 'Not provided'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Weight</Label>
                    <p className="text-sm">{selectedPatient.weight_kg ? `${selectedPatient.weight_kg} kg` : 'Not provided'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Hospital</Label>
                    <p className="text-sm">{selectedPatient.hospital || 'Not provided'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <p className="text-sm">{selectedPatient.phone}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <p className="text-sm">{selectedPatient.email || 'Not provided'}</p>
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label>Address</Label>
                    <p className="text-sm">{selectedPatient.address || 'Not provided'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Emergency Contact</Label>
                    <p className="text-sm">{selectedPatient.emergency_contact || 'Not provided'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Emergency Phone</Label>
                    <p className="text-sm">{selectedPatient.emergency_phone || 'Not provided'}</p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="medical" className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Chief Complaint</Label>
                    <p className="text-sm">{selectedPatient.chief_complaint || 'Not provided'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Diagnosis</Label>
                    <p className="text-sm">{selectedPatient.diagnosis || 'Not provided'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Medical History</Label>
                    <p className="text-sm">{selectedPatient.medical_history || 'No medical history available'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Drug History</Label>
                    <p className="text-sm">{selectedPatient.drug_history || 'Not provided'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Past Anesthesia History</Label>
                    <p className="text-sm">{selectedPatient.past_anesthesia_history || 'Not provided'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Allergies</Label>
                    <p className="text-sm">{selectedPatient.allergies || 'No known allergies'}</p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="vitals" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Temperature</Label>
                    <p className="text-sm">{selectedPatient.temperature ? `${selectedPatient.temperature}°C` : 'Not recorded'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Pulse</Label>
                    <p className="text-sm">{selectedPatient.pulse ? `${selectedPatient.pulse} bpm` : 'Not recorded'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Blood Pressure</Label>
                    <p className="text-sm">{selectedPatient.blood_pressure || 'Not recorded'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Respiration</Label>
                    <p className="text-sm">{selectedPatient.respiration ? `${selectedPatient.respiration}/min` : 'Not recorded'}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Laboratory Values</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Hb%</Label>
                      <p className="text-sm">{selectedPatient.hemoglobin || 'Not recorded'}</p>
                    </div>
                    <div className="space-y-2">
                      <Label>Blood Group</Label>
                      <p className="text-sm">{selectedPatient.blood_group || 'Not recorded'}</p>
                    </div>
                    <div className="space-y-2">
                      <Label>RBS</Label>
                      <p className="text-sm">{selectedPatient.random_blood_sugar ? `${selectedPatient.random_blood_sugar} mg/dL` : 'Not recorded'}</p>
                    </div>
                    <div className="space-y-2">
                      <Label>Blood Urea</Label>
                      <p className="text-sm">{selectedPatient.blood_urea ? `${selectedPatient.blood_urea} mg/dL` : 'Not recorded'}</p>
                    </div>
                    <div className="space-y-2">
                      <Label>Serum Creatinine</Label>
                      <p className="text-sm">{selectedPatient.serum_creatinine ? `${selectedPatient.serum_creatinine} mg/dL` : 'Not recorded'}</p>
                    </div>
                    <div className="space-y-2">
                      <Label>ASA Classification</Label>
                      <p className="text-sm">{selectedPatient.asa_classification || 'Not recorded'}</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="examination" className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Respiratory System</Label>
                    <p className="text-sm">{selectedPatient.respiratory_system || 'Not examined'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Cardiovascular System</Label>
                    <p className="text-sm">{selectedPatient.cardiovascular_system || 'Not examined'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Per Abdomen</Label>
                    <p className="text-sm">{selectedPatient.per_abdomen || 'Not examined'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Central Nervous System</Label>
                    <p className="text-sm">{selectedPatient.central_nervous_system || 'Not examined'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>ECG</Label>
                    <p className="text-sm">{selectedPatient.ecg || 'Not recorded'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Chest X-Ray</Label>
                    <p className="text-sm">{selectedPatient.chest_xray || 'Not recorded'}</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Other Investigations</Label>
                    <p className="text-sm">{selectedPatient.other_investigations || 'None'}</p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}