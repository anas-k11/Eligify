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
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { checkProfileCompletion } from "@/services/profileService";
import { fetchSchemes } from "@/services/schemeService";

export default function Profile(){

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

useEffect(() => {

    const getUser = async () => {

        const token = localStorage.getItem("token");

        const res = await fetch(
            `${baseURL}/api/auth/me`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await res.json();

        if (data.success) {

            if (data.user.role !== "USER") {
                router.replace("/");
            }

        }

    };

    getUser();

}, []);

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
    bplStatus: null,          
    caste: "",              
    occupation: "",          
    education: "", 

    disabilityStatus: null,
    disability: "",

    ownHouse: null,
    houseType: "",

    isFarmer: null,
    landholding: ""
});

const formatUser = (user) => ({
  name: user.name || "",
  email: user.email || "",
  password: user.password || "",

  state: user.state || "",
  district: user.district || "",
  block: user.block || "",
  village: user.village || "",
  residenceType: user.residenceType || "",

  age: user.age ?? "",
  gender: user.gender || "",
  maritalStatus: user.maritalStatus || "",

  income: user.income ?? "",
  bplStatus: user.bplStatus ?? null,

  caste: user.caste || "",
  occupation: user.occupation || "",
  education: user.education || "",

  disabilityStatus: user.disabilityStatus ?? null,
  disability: user.disability || "",

  ownHouse: user.ownHouse ?? null,
  houseType: user.houseType || "",

  isFarmer: user.isFarmer ?? null,
  landholding: user.landholding ?? "",

  eligibilityFingerprint:
  user.eligibilityFingerprint || "",
});

const [originalProfile, setOriginalProfile] = useState({});
const [normalizedOriginalProfile, setNormalizedOriginalProfile] = useState({});
const [completionPercentage, setCompletionPercentage] = useState(0);

const cleanData = {
  name: profileData.name || null,
  email: profileData.email || null,
  password: profileData.password || null,

  state: profileData.state || null,
  district: profileData.district || null,
  block: profileData.block || null,
  village: profileData.village || null,
  residenceType: profileData.residenceType || null,

  age: profileData.age !== "" && profileData.age !== null ? Number(profileData.age) : null,
  gender: profileData.gender || null,
  maritalStatus: profileData.maritalStatus || null,

  income: profileData.income !== "" && profileData.income !== null ? Number(profileData.income) : null,
  bplStatus: profileData.bplStatus ?? null,

  caste: profileData.caste || null,
  occupation: profileData.occupation || null,
  education: profileData.education || null,

  disabilityStatus: Boolean(profileData.disabilityStatus) ?? null,
  disability: profileData.disability || null,

  ownHouse: Boolean(profileData.ownHouse) ?? null,
  houseType: profileData.houseType || null,

  isFarmer: Boolean(profileData.isFarmer) ?? null,
  landholding:
    profileData.landholding !== "" &&
    profileData.landholding !== null
      ? Number(profileData.landholding)
      : null,
};

const [ isDisabled, setIsDisabled ] = useState(false);
const [loading, setLoading] = useState(true);
const [isComplete, setIsComplete] = useState(false);
const [schemes, setSchemes] = useState([]);
const [user, setUser] = useState({name:" ", email:" "});

const router = useRouter();

const hasFetched = useRef(false);

useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
        router.replace("/");
        return;
    }

    const getSchemes = async () => {
        try {
            const data = await fetchSchemes(router);

            if (!data || !Array.isArray(data)) {
                setSchemes([]);
                return;
            }

            setSchemes(data);

        } catch (error) {
            setSchemes([]);
            toast.error("Failed to load schemes.");
        } finally {
            setLoading(false);
        }
    };

    getSchemes();

}, []);

useEffect(()=>{
  const token = localStorage.getItem("token");
  if(!token){
    router.replace("/");
    return;
  }
    const fetchProfile = async () => {
      if( !hasFetched.current){
        hasFetched.current = true;
        await getProfile();
        setLoading(false);
        await getStatus();
      }

  };

  fetchProfile();
},[]);

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    const storedEmail = localStorage.getItem("UserEmail");
    if (storedUser && storedEmail) {
      setUser({name: storedUser, email: storedEmail});
    }
  }, []);

const handleUnauthorized = () => {
  toast.error("You’ve been logged out.");
  localStorage.removeItem("token");
  localStorage.removeItem("loggedInUser");
  localStorage.removeItem("UserEmail");
  router.replace("/");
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
    }

  if (data.success) {
      console.log("userr:", data.user);

      setProfileData(formatUser(data.user));
      const formattedUser = formatUser(data.user);

      setOriginalProfile(formattedUser);

      setNormalizedOriginalProfile({

        name:
          formattedUser.name || null,

        email:
          formattedUser.email || null,

        password:
          formattedUser.password || null,

        state:
          formattedUser.state || null,

        district:
          formattedUser.district || null,

        block:
          formattedUser.block || null,

        village:
          formattedUser.village || null,

        residenceType:
          formattedUser.residenceType || null,

        age:
          formattedUser.age !== ""
            ? Number(formattedUser.age)
            : null,

        gender:
          formattedUser.gender || null,

        maritalStatus:
          formattedUser.maritalStatus || null,

        income:
          formattedUser.income !== ""
            ? Number(formattedUser.income)
            : null,

        bplStatus:
          formattedUser.bplStatus ?? null,

        caste:
          formattedUser.caste || null,

        occupation:
          formattedUser.occupation || null,

        education:
          formattedUser.education || null,

        disabilityStatus:
          formattedUser.disabilityStatus ?? null,

        disability:
          formattedUser.disability || null,

        ownHouse:
          formattedUser.ownHouse ?? null,

        houseType:
          formattedUser.houseType || null,

        isFarmer:
          formattedUser.isFarmer ?? null,

        landholding:
          formattedUser.landholding !== ""
            ? Number(
                formattedUser.landholding
              )
            : null
      });
      
  } else {
      toast.error(data.message);
  }

  }catch{
    toast.error("Request failed. Try again.");
  }
  
};

const isChanged =
  JSON.stringify(cleanData) !==
  JSON.stringify(
    normalizedOriginalProfile
  );

const getStatus = async () => {

    try {

        const token = localStorage.getItem("token");

        if (!token) {
            router.replace("/");
            return;
        }

        const data = await checkProfileCompletion(router);

        if (!data) {

            setIsComplete(false);
            setCompletionPercentage(0);

            return;
        }

        setIsComplete(data.complete);

        setCompletionPercentage(
            data.percentage || 0
        );

    } catch (error) {

        console.log(error);

        setIsComplete(false);

        setCompletionPercentage(0);

        toast.error("Failed to load status.");

    } finally {

        setLoading(false);

    }
};

const handleChange = (e) =>{
    const { name,value } = e.target;
    setProfileData((prev) => ({...prev,[name]: value}))
}

const getEligibilityFingerprint = (
  data
) => {

  return JSON.stringify({

    state: data.state,
    district: data.district,
    block: data.block,
    village: data.village,

    residenceType:
      data.residenceType,

    age: data.age,

    gender: data.gender,

    maritalStatus:
      data.maritalStatus,

    income: data.income,

    bplStatus:
      data.bplStatus,

    caste: data.caste,

    occupation:
      data.occupation,

    education:
      data.education,

    disabilityStatus:
      data.disabilityStatus,

    disability:
      data.disability,

    ownHouse:
      data.ownHouse,

    houseType:
      data.houseType,

    isFarmer:
      data.isFarmer,

    landholding:
      data.landholding
  });
};

const handleProfile = async (e) => {

  e.preventDefault();

  if (!isChanged) {

    toast.info(
      "No profile changes detected."
    );

    return;
  }

  setIsDisabled(true);

  const token = localStorage.getItem("token");

  const newEligibilityFingerprint =
      getEligibilityFingerprint(
        cleanData
      );

  const savedEligibilityFingerprint =
    originalProfile
      ?.eligibilityFingerprint || "";  

  try {

    const response = await fetch(
      `${baseURL}/api/user/update-profile`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(cleanData),
      }
    );

    if (response.status === 401) {
      handleUnauthorized();
      return;
    }

    const data = await response.json();

    if (!data.success) {
      toast.error(data.message);
      return;
    }

    toast.success(data.message);

    await getProfile();

    const status =
      await checkProfileCompletion(router);

    setIsComplete(status.complete);

    setCompletionPercentage(status.percentage);

    if (status.complete) {

      if (
        newEligibilityFingerprint !==
        savedEligibilityFingerprint
      ) {

        localStorage.setItem(
          "startEligibilityMatching",
          "true"
        );

      } else {

        localStorage.removeItem(
          "startEligibilityMatching"
        );
      }

      router.push("/dashboard");

    } else {

      localStorage.removeItem(
        "startEligibilityMatching"
      );
    }

  } catch (err) {

    console.error(err);

    toast.error("Request failed. Try again.");

  } finally {

    setIsDisabled(false);
  }
};

return (
  <div className="min-h-screen bg-linear-to-br from-slate-100 via-blue-50 to-slate-100 px-4 py-10">

    <div className="max-w-4xl mx-auto space-y-6">

      <div className="bg-white/80 backdrop-blur border rounded-2xl p-5 shadow-sm flex justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            {user.name || "Your Profile"}
          </h2>
          <p className="text-xs text-slate-500">{user.email}</p>
        </div>

        <div className="text-right">
          <p className="text-xs text-slate-500">Profile Status</p>
          <span className="text-sm text-blue-600 font-medium">{isComplete? "Complete" : "Incomplete"}</span>
        </div>
      </div>

      <div className="bg-white border rounded-xl p-4 shadow-sm">

          <div className="flex items-center justify-between mb-2">

            <p className="text-xs text-slate-500">
              Profile Completion
            </p>

            <p className="text-xs font-medium text-slate-600">
              {completionPercentage}%
            </p>

          </div>

        <div className="w-full h-2 bg-slate-200 rounded-full">

          <div className="h-full bg-blue-600 rounded-full" style={{ width: `${completionPercentage}%`}} />

        </div>

      </div>

      <Card className="border border-slate-200 shadow-sm rounded-2xl">

        <CardHeader className="border-b">
          <CardTitle className="text-lg font-semibold text-slate-800">
            Complete Your Profile
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            Provide details to check scheme eligibility
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">

          <div className="bg-white border rounded-xl p-4 space-y-4">
            <h3 className="text-sm font-semibold text-slate-700">Account Information</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-slate-600">Full Name</Label>
                <Input name="name" value={profileData.name} onChange={handleChange} />
              </div>

              <div>
                <Label className="text-xs text-slate-600">Email</Label>
                <Input value={profileData.email} disabled className="bg-slate-100" />
              </div>
            </div>

            <div className="flex justify-end">
              <Link href="/change-password">
                <Button variant="link" className="text-blue-600 text-xs px-0">
                  Change Password
                </Button>
              </Link>
            </div>
          </div>

          <div className="bg-white border rounded-xl p-4 space-y-4">
            <h3 className="text-sm font-semibold text-slate-700">Personal Information</h3>

            <div className="grid grid-cols-2 gap-4">

              <div>
                <Label className="text-xs text-slate-600">Age</Label>
                <Input type="number" min="1" name="age" value={profileData.age} onChange={handleChange}/>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Gender</Label>
                <Select value={profileData.gender || undefined}
                  onValueChange={(v)=>setProfileData({...profileData, gender:v})}>
                  <SelectTrigger><SelectValue placeholder="Select Gender"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MALE">Male</SelectItem>
                    <SelectItem value="FEMALE">Female</SelectItem>
                    <SelectItem value="OTHER">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Marital Status</Label>
                <Select value={profileData.maritalStatus || undefined}
                  onValueChange={(v)=>setProfileData({...profileData, maritalStatus:v})}>
                  <SelectTrigger><SelectValue placeholder="Select Status"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SINGLE">Single</SelectItem>
                    <SelectItem value="MARRIED">Married</SelectItem>
                    <SelectItem value="WIDOWED">Widowed</SelectItem>
                    <SelectItem value="DIVORCED">Divorced</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Education</Label>
                <Select value={profileData.education || undefined}
                  onValueChange={(v)=>setProfileData({...profileData, education:v})}>
                  <SelectTrigger><SelectValue placeholder="Select Education"/></SelectTrigger>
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
                <Label className="text-xs text-slate-600">Disability</Label>
                <Select value={cleanData.disabilityStatus?.toString()}
                  onValueChange={(v)=>{
                    const status = v==="true";
                    setProfileData({...profileData, disabilityStatus:status, disability: status?profileData.disability:undefined});
                  }}>
                  <SelectTrigger><SelectValue placeholder="Select"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Yes</SelectItem>
                    <SelectItem value="false">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Disability Type</Label>
                <Select key={profileData.disabilityStatus}
                  disabled={!profileData.disabilityStatus}
                  value={profileData.disability || undefined}
                  onValueChange={(v)=>setProfileData({...profileData, disability:v})}>
                  <SelectTrigger><SelectValue placeholder="Select Type"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PHYSICAL">Physical</SelectItem>
                    <SelectItem value="VISION">Vision</SelectItem>
                    <SelectItem value="HEARING">Hearing</SelectItem>
                    <SelectItem value="INTELLECTUAL">Intellectual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

            </div>
          </div>

          <div className="bg-white border rounded-xl p-4 space-y-4">
            <h3 className="text-sm font-semibold text-slate-700">Location Details</h3>

            <div className="grid grid-cols-2 gap-4">

              <div>
                <Label className="text-xs text-slate-600">State</Label>
                <Input name="state" value={profileData.state} onChange={handleChange}/>
              </div>

              <div>
                <Label className="text-xs text-slate-600">District</Label>
                <Input name="district" value={profileData.district} onChange={handleChange}/>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Block</Label>
                <Input name="block" value={profileData.block} onChange={handleChange}/>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Village</Label>
                <Input name="village" value={profileData.village} onChange={handleChange}/>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Residence Type</Label>
                <Select value={profileData.residenceType || undefined}
                  onValueChange={(v)=>setProfileData({...profileData,residenceType:v})}>
                  <SelectTrigger><SelectValue placeholder="Select Type"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="RURAL">Rural</SelectItem>
                    <SelectItem value="URBAN">Urban</SelectItem>
                  </SelectContent>
                </Select>
              </div>

            </div>
          </div>

          <div className="bg-white border rounded-xl p-4 space-y-4">
            <h3 className="text-sm font-semibold text-slate-700">Socio-Economic</h3>

            <div className="grid grid-cols-2 gap-4">

              <div>
                <Label className="text-xs text-slate-600">Income</Label>
                <Input type="number" min="0" name="income" value={profileData.income ?? ""} onChange={handleChange}/>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Caste</Label>
                <Select value={profileData.caste || undefined}
                  onValueChange={(v)=>setProfileData({...profileData,caste:v})}>
                  <SelectTrigger><SelectValue placeholder="Select Caste"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GENERAL">General</SelectItem>
                    <SelectItem value="OBC">OBC</SelectItem>
                    <SelectItem value="SC">SC</SelectItem>
                    <SelectItem value="ST">ST</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Occupation</Label>
                <Select value={profileData.occupation || undefined}
                  onValueChange={(v)=>setProfileData({...profileData,occupation:v})}>
                  <SelectTrigger><SelectValue placeholder="Select Occupation"/></SelectTrigger>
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
                <Label className="text-xs text-slate-600">BPL Status</Label>
                <Select value={profileData.bplStatus?.toString()}
                  onValueChange={(v)=>setProfileData({...profileData,bplStatus:v==="true"})}>
                  <SelectTrigger><SelectValue placeholder="Select"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Yes</SelectItem>
                    <SelectItem value="false">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

            </div>
          </div>

          <div className="bg-white border rounded-xl p-4 space-y-4">
            <h3 className="text-sm font-semibold text-slate-700">Housing & Farming</h3>

            <div className="grid grid-cols-2 gap-4">

              <div>
                <Label className="text-xs text-slate-600">Own House</Label>
                <Select value={cleanData.ownHouse?.toString()}
                  onValueChange={(v)=>{
                    const status = v==="true";
                    setProfileData({...profileData,ownHouse:status, houseType: status?profileData.houseType:undefined});
                  }}>
                  <SelectTrigger><SelectValue placeholder="Select"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Yes</SelectItem>
                    <SelectItem value="false">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-slate-600">House Type</Label>
                <Select key={profileData.ownHouse}
                  disabled={!profileData.ownHouse}
                  value={profileData.houseType || undefined}
                  onValueChange={(v)=>setProfileData({...profileData,houseType:v})}>
                  <SelectTrigger><SelectValue placeholder="Select Type"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PUCCA">Pucca</SelectItem>
                    <SelectItem value="KUTCHA">Kutcha</SelectItem>
                    <SelectItem value="SEMI_PUCCA">Semi Pucca</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Is Farmer</Label>
                <Select value={cleanData.isFarmer?.toString()}
                  onValueChange={(v)=>{
                    const status = v==="true";
                    setProfileData({...profileData,isFarmer:status, landholding: status?profileData.landholding:undefined});
                  }}>
                  <SelectTrigger><SelectValue placeholder="Select"/></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Yes</SelectItem>
                    <SelectItem value="false">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-slate-600">Landholding (Acres)</Label>
                <Input
                  type="number"
                  disabled={!profileData.isFarmer}
                  value={profileData.landholding ?? ""}
                  onChange={(e)=>setProfileData({...profileData, landholding:e.target.value?Number(e.target.value):undefined})}
                />
              </div>

            </div>
          </div>

        </CardContent>

        <CardFooter className="border-t pt-5 flex justify-between">
          <p className="text-xs text-slate-500">Ensure all details are correct</p>

          <Button 
            className="w-30 h-10 bg-blue-600 hover:bg-blue-700 text-white"
            onClick={handleProfile} disabled={!isChanged || isDisabled}>
            Save Profile
          </Button>
        </CardFooter>

      </Card>

    </div>

  </div>
);
}