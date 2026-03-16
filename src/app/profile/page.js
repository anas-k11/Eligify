"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function Profile(){

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

const [ profileData, setProfileData] = useState({
    name: "",               
    email: "",              
    password: "",            

    state: "",               
    district: "",            
    block: "",               
    village: "",             
    residenceType: "",      

    age: "",                 
    gender: "",             
    maritalStatus: "",       

    income: "",              
    bplStatus: "",          
    caste: "",              
    occupation: "",          
    education: "", 

    disabilityStatus: false,
    disability: "",

    ownHouse: false,
    houseType: "",

    isFarmer: false,
    landholding: ""
})

const cleanData = {
  name: profileData.name || null,
  email: profileData.email || null,
  password: profileData.password || null,

  state: profileData.state || null,
  district: profileData.district || null,
  block: profileData.block || null,
  village: profileData.village || null,
  residenceType: profileData.residenceType || null,

  age: profileData.age ? Number(profileData.age) : null,
  gender: profileData.gender || null,
  maritalStatus: profileData.maritalStatus || null,

  income: profileData.income ? Number(profileData.income) : null,
  bplStatus:
    profileData.bplStatus === "true"
      ? true
      : profileData.bplStatus === "false"
      ? false
      : null,

  caste: profileData.caste || null,
  occupation: profileData.occupation || null,
  education: profileData.education || null,

  disabilityStatus: Boolean(profileData.disabilityStatus),
  disability: profileData.disability || null,

  ownHouse: Boolean(profileData.ownHouse),
  houseType: profileData.houseType || null,

  isFarmer: Boolean(profileData.isFarmer),
  landholding: profileData.landholding
    ? Number(profileData.landholding)
    : null
};

const [ isDisabled, setIsDisabled ] = useState(false);

const router = useRouter();

useEffect(()=>{
  const token = localStorage.getItem("token");
  if(!token){
    router.replace("/login")
  }
  getProfile();
},[]);

const handleUnauthorized = () => {
  toast.error("You’ve been logged out because you signed in on another device.");
  localStorage.removeItem("token");
  router.push("/login");
};
  

const getProfile = async () => {

  const token = localStorage.getItem("token");

  try{
    const response = await fetch(`${baseURL}/api//user/profile`,{
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
    });

    const data = await response.json();

    if (response.status === 401) {
      handleUnauthorized();
      return;
    }

  if (data.success) {
      console.log("userr:", data.user);

      setProfileData({
          name: data.user.name || "",
          email: data.user.email || "",
          password: data.user.password,

          state: data.user.state || "",
          district: data.user.district || "",
          block: data.user.block || "",
          village: data.user.village || "",
          residenceType: data.user.residenceType || "",

          age: data.user.age || "",
          gender: data.user.gender || "",
          maritalStatus: data.user.maritalStatus || "",

          income: data.user.income || "",
          bplStatus: data.user.bplStatus || "",
          caste: data.user.caste || "",
          occupation: data.user.occupation || "",
          education: data.user.education || "",

          disabilityStatus: data.user.disabilityStatus || false,
          disability: data.user.disability || "",

          ownHouse: data.user.ownHouse || false,
          houseType: data.user.houseType || "",

          isFarmer: data.user.isFarmer || false,
          landholding: data.user.landholding || ""
      });

  } else {
      toast.error(data.message);
  }

  }catch{
    toast.error("Request failed. Try again.");
  }

}

const handleChange = (e) =>{
    const { name,value } = e.target;
    setProfileData((prev) => ({...prev,[name]: value}))
}

const handleProfile = async (e) => {
  
  e.preventDefault();
  setIsDisabled(true);

  const token = localStorage.getItem("token");

  try{
    const response = await fetch(`${baseURL}/api//user/update-profile`,{
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body:JSON.stringify(cleanData),
    });

    const data = response.json();
    console.log("-->",data.success);

    if(data.success){
      console.log("-->",data.message);
      await getProfile();
      setIsDisabled(false);
      toast.success(data.message);

    }else{
      toast.error(data.message);
    }

  }catch{
    toast.error("Request failed. Try again.");
  }finally{
    setIsDisabled(false);
  }
  

}

return (
        <div className="flex justify-center bg-slate-100 min-h-screen px-4 py-10">

        <Card className="w-full max-w-3xl border border-slate-200 shadow-sm">

        <CardHeader className="border-b">
        <CardTitle className="text-xl font-semibold text-slate-800">
        Complete Your Profile
        </CardTitle>

        <CardDescription className="text-xs text-slate-500">
        Provide the following details so we can determine scheme eligibility
        </CardDescription>
        </CardHeader>


        <CardContent className="space-y-8">

         
        <div className="space-y-4">

        <h3 className="text-sm font-semibold text-slate-700">
        Account Information
        </h3>

        <div className="grid grid-cols-2 gap-4">

        <div>
        <Label className="text-xs">Full Name</Label>
        <Input
        name="name"
        value={profileData.name}
        onChange={handleChange}
        placeholder="Enter full name"
        />
        </div>

        <div>
        <Label className="text-xs">Email Address</Label>
        <Input
        name="email"
        value={profileData.email}
        disabled
        className="bg-slate-100"
        />
        </div>

        </div>

        <div className="flex justify-end">
        <Link href="/change-password">
        <Button
        variant="link"
        className="text-blue-600 text-xs px-0"
        >
        Change Password
        </Button>
        </Link>
        </div>

        </div>

        <hr className="border-slate-200" />   

        {/* PERSONAL DETAILS */}
        <div className="space-y-4">

        <h3 className="text-sm font-semibold text-slate-700">
        Personal Information
        </h3>

        <div className="grid grid-cols-2 gap-4">

        <div>
        <Label className="text-xs">Age</Label>
        <Input name="age" type="number"
         value={profileData.age}
         onChange={handleChange}
        />
        </div>

        <div>
        <Label className="text-xs">Gender</Label>
        <Select name="gender"
          value={profileData.gender || undefined}
          onValueChange={(value) =>
            setProfileData({ ...profileData, gender: value })
          }
        >
        <SelectTrigger>
        <SelectValue placeholder="Select Gender" />
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="MALE">Male</SelectItem>
        <SelectItem value="FEMALE">Female</SelectItem>
        <SelectItem value="OTHER">Other</SelectItem>
        </SelectContent>
        </Select>
        </div>

        <div>
        <Label className="text-xs">Marital Status</Label>
        <Select name="maritalStatus"
          value={profileData.maritalStatus || undefined}
          onValueChange={(value) =>
            setProfileData({ ...profileData, maritalStatus: value })
          }
        >
        <SelectTrigger>
        <SelectValue placeholder="Select Status" />
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="SINGLE">Single</SelectItem>
        <SelectItem value="MARRIED">Married</SelectItem>
        <SelectItem value="WIDOWED">Widowed</SelectItem>
        <SelectItem value="DIVORCED">Divorced</SelectItem>
        </SelectContent>
        </Select>
        </div>

        <div>
        <Label className="text-xs">Education</Label>
        <Select name="education"
          value={profileData.education || undefined}
          onValueChange={(value) =>
            setProfileData({ ...profileData, education: value })
          }
        >
        <SelectTrigger>
        <SelectValue placeholder="Education Level" />
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="NONE">None</SelectItem>
        <SelectItem value="PRIMARY">Primary</SelectItem>
        <SelectItem value="SECONDARY">Secondary</SelectItem>
        <SelectItem value="HIGHER_SECONDARY">Higher Secondary</SelectItem>
        <SelectItem value="GRADUATE">Graduate</SelectItem>
        <SelectItem value="POSTGRADUATE">Post Graduate</SelectItem>
        </SelectContent>
        </Select>
        </div>

        <div>
        <Label className="text-xs">Disability</Label>
        <Select name="disabilityStatus"
         value={profileData.disabilityStatus?.toString()}
         onValueChange={(value) =>{
            const status = value === "true";

            setProfileData({
            ...profileData,
            disabilityStatus: status,
            disability: status ? profileData.disability : undefined
            })
        }}
        >
        <SelectTrigger>
        <SelectValue placeholder="Select"/>
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="true">Yes</SelectItem>
        <SelectItem value="false">No</SelectItem>
        </SelectContent>
        </Select>
        </div>

        <div>
        <Label className="text-xs">Disability Type</Label>
        <Select name="disability"
          key={profileData.disabilityStatus}
          disabled={!profileData.disabilityStatus}
          value={profileData.disability || undefined}
          onValueChange={(value) =>
            setProfileData({ ...profileData, disability: value })
          }
         >
        <SelectTrigger>
        <SelectValue placeholder="Select Type"/>
        </SelectTrigger> 
        <SelectContent>
        <SelectItem value="PHYSICAL">Physical</SelectItem>
        <SelectItem value="VISION">Vision</SelectItem>
        <SelectItem value="HEARING">Hearing</SelectItem> 
        <SelectItem value="INTELLECTUAL">Intellectual</SelectItem>
 
        </SelectContent>
        </Select>
        </div>

        </div>


        {/* LOCATION */}
        <div className="space-y-4">

        <h3 className="text-sm font-semibold text-slate-700">
        Location Details
        </h3>

        <div className="grid grid-cols-2 gap-4">

        <div>
        <Label className="text-xs">State</Label>
        <Input name="state"
         value={profileData.state}
         onChange={handleChange}
        />
        </div>

        <div>
        <Label className="text-xs">District</Label>
        <Input name="district"
         value={profileData.district}
         onChange={handleChange}
        />
        </div>

        <div>
        <Label className="text-xs">Block</Label>
        <Input name="block"
         value={profileData.block}
         onChange={handleChange}
        />
        </div>

        <div>
        <Label className="text-xs">Village</Label>
        <Input name="village" 
         value={profileData.village}
         onChange={handleChange}
        />
        </div>

        <div>
        <Label className="text-xs">Residence Type</Label>
        <Select name="residenceType"
          value={profileData.residenceType || undefined}
          onValueChange={(value) =>
            setProfileData({ ...profileData, residenceType: value })
          }
        >
        <SelectTrigger>
        <SelectValue placeholder="Select Residence Type" />
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="RURAL">Rural</SelectItem>
        <SelectItem value="URBAN">Urban</SelectItem>
        </SelectContent>
        </Select>
        </div>

        </div>

        </div>
        </div>

        {/* ECONOMIC */}
        <div className="space-y-4">

        <h3 className="text-sm font-semibold text-slate-700">
        Socio-Economic Details
        </h3>

        <div className="grid grid-cols-2 gap-4">

        <div>
        <Label className="text-xs">Income (Annual)</Label>
        <Input name="income" type="number"
         value={profileData.income}
         onChange={handleChange}
        />
        </div>

        <div>
        <Label className="text-xs">Caste</Label>
        <Select name="caste"
          value={profileData.caste || undefined}
          onValueChange={(value) =>
            setProfileData({ ...profileData, caste: value })
          }
        >
        <SelectTrigger>
        <SelectValue placeholder="Select Caste"/>
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="GENERAL">General</SelectItem>
        <SelectItem value="OBC">OBC</SelectItem>
        <SelectItem value="SC">SC</SelectItem>
        <SelectItem value="ST">ST</SelectItem>
        </SelectContent>
        </Select>
        </div>

        <div>
        <Label className="text-xs">Occupation</Label>
        <Select name="occupation"
          value={profileData.occupation || undefined}
          onValueChange={(value) =>
            setProfileData({ ...profileData, occupation: value })
          }
        >
        <SelectTrigger>
        <SelectValue placeholder="Select Occupation"/>
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="FARMER">Farmer</SelectItem>
        <SelectItem value="LABOURER">Labourer</SelectItem>
        <SelectItem value="STUDENT">Student</SelectItem>
        <SelectItem value="SELF_EMPLOYED">Self Employed</SelectItem>
        <SelectItem value="GOVERNMENT_EMPLOYEE">Government Employee</SelectItem>
        <SelectItem value="PRIVATE_EMPLOYEE">Private Employee</SelectItem>
        <SelectItem value="UNEMPLOYED">Unemployed</SelectItem>
        </SelectContent>
        </Select>
        </div>

        <div>
        <Label className="text-xs">BPL Status</Label>
        <Select name="bplStatus"
         value={profileData.bplStatus?.toString()}
         onValueChange={(value) =>{
            const status = value === "true";

            setProfileData({
            ...profileData,
            bplStatus: status,
            })
        }}
        >
        <SelectTrigger>
        <SelectValue placeholder="Select"/>
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="true">Yes</SelectItem>
        <SelectItem value="false">No</SelectItem>
        </SelectContent>
        </Select>
        </div>

        </div>
        </div>


        {/* HOUSING */}
        <div className="space-y-4">

        <h3 className="text-sm font-semibold text-slate-700">
        Housing & Farming
        </h3>

        <div className="grid grid-cols-2 gap-4">

        <div>
        <Label className="text-xs">Own House</Label>
        <Select name="ownHouse"
         value={profileData.ownHouse?.toString()}
         onValueChange={(value) =>{
            const status = value === "true";

            setProfileData({
            ...profileData,
            ownHouse: status,
            houseType: status ? profileData.houseType : undefined
            })
        }}
        >
        <SelectTrigger>
        <SelectValue placeholder="Select"/>
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="true">Yes</SelectItem>
        <SelectItem value="false">No</SelectItem>
        </SelectContent>
        </Select>
        </div>

        <div>
        <Label className="text-xs">House Type</Label>
        <Select name="houseType"
          key={profileData.ownHouse}
          disabled={!profileData.ownHouse}
          value={profileData.houseType || undefined}
          onValueChange={(value) =>
            setProfileData({ ...profileData, houseType: value })
          }
         >
        <SelectTrigger>
        <SelectValue placeholder="Select Type"/>
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="PUCCA">Pucca</SelectItem>
        <SelectItem value="KUTCHA">Kutcha</SelectItem>
        <SelectItem value="SEMI_PUCCA">Semi Pucca</SelectItem>
        </SelectContent>
        </Select>
        </div>

        <div>
        <Label className="text-xs">Is Farmer</Label>
        <Select name="isFarmer"
         value={profileData.isFarmer?.toString()}
         onValueChange={(value) =>{
            const status = value === "true";

            setProfileData({
            ...profileData,
            isFarmer: status,
            landholding: status ? profileData.landholding : undefined
            })
        }}
        >
        <SelectTrigger>
        <SelectValue placeholder="Select"/>
        </SelectTrigger>
        <SelectContent>
        <SelectItem value="true">Yes</SelectItem>
        <SelectItem value="false">No</SelectItem>
        </SelectContent>
        </Select>
        </div>

        <div>
        <Label className="text-xs">Landholding (Acres)</Label>
        <Input
            name="landholding"
            type="number"
            key={profileData.isFarmer}
            disabled={!profileData.isFarmer}
            value={profileData.landholding ?? ""}
            onChange={(e) =>
                setProfileData({
                ...profileData,
                landholding: e.target.value ? Number(e.target.value) : undefined
                })
            }
        />
        </div>

        </div>

        </div>


        </CardContent>

        <CardFooter className="border-t pt-5">

        <Button className="w-full bg-blue-600 hover:bg-blue-700"
         type="submit" 
         onClick={handleProfile}
         disabled={isDisabled}
        >
         Save Profile
        </Button>

        </CardFooter>

        </Card>

        </div>
)
}