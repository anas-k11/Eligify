import { toast } from "sonner";

export const checkProfileCompletion = async (router) => {

    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

    try {

        const token = localStorage.getItem("token");

        if (!token) {

            router.replace("/login");

            return {
                complete: false,
                percentage: 0,
                profile: null
            };
        }

        const response = await fetch(
            `${baseURL}/api/user/profile`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (response.status === 401) {

            localStorage.removeItem("token");
            localStorage.removeItem("loggedInUser");

            router.push("/");

            return {
                complete: false,
                percentage: 0,
                profile: null
            };
        }

        const data = await response.json();

        if (!data.success) {

            toast.error(
                data.message || "Failed to fetch profile."
            );

            return {
                complete: false,
                percentage: 0,
                profile: null
            };
        }

        const profile = data.user;

        const baseFields = [

            "state",
            "district",
            "block",
            "village",
            "residenceType",

            "age",
            "gender",
            "maritalStatus",

            "income",
            "bplStatus",
            "caste",
            "occupation",
            "education",

            "disabilityStatus",
            "ownHouse",
            "isFarmer"
        ];

        let completedFields = 0;
        let totalFields = baseFields.length;

        baseFields.forEach((field) => {

            const value = profile[field];

            if (
                value !== null &&
                value !== undefined &&
                value !== ""
            ) {
                completedFields++;
            }

        });

        if (profile.disabilityStatus === true) {

            totalFields++;

            if (
                profile.disability !== null &&
                profile.disability !== undefined &&
                profile.disability !== ""
            ) {
                completedFields++;
            }
        }

        if (profile.ownHouse === true) {

            totalFields++;

            if (
                profile.houseType !== null &&
                profile.houseType !== undefined &&
                profile.houseType !== ""
            ) {
                completedFields++;
            }
        }

        if (profile.isFarmer === true) {

            totalFields++;

            if (
                profile.landholding !== null &&
                profile.landholding !== undefined &&
                profile.landholding !== ""
            ) {
                completedFields++;
            }
        }

        const percentage = Math.round(
            (completedFields / totalFields) * 100
        );

        const baseValid = baseFields.every((field) => {

            const value = profile[field];

            return (
                value !== null &&
                value !== undefined &&
                value !== ""
            );

        });

        const disabilityValid =
            profile.disabilityStatus === false ||

            (
                profile.disabilityStatus === true &&

                profile.disability !== null &&
                profile.disability !== undefined &&
                profile.disability !== ""
            );

        const houseValid =
            profile.ownHouse === false ||

            (
                profile.ownHouse === true &&

                profile.houseType !== null &&
                profile.houseType !== undefined &&
                profile.houseType !== ""
            );

        const farmerValid =
            profile.isFarmer === false ||

            (
                profile.isFarmer === true &&

                profile.landholding !== null &&
                profile.landholding !== undefined &&
                profile.landholding !== ""
            );

        const isComplete =
            baseValid &&
            disabilityValid &&
            houseValid &&
            farmerValid;

        return {
            complete: isComplete,
            percentage,
            profile
        };

    } catch (error) {

        toast.error("Request failed.");

        return {
            complete: false,
            percentage: 0,
            profile: null
        };
    }
};