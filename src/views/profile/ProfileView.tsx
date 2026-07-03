import { useAuth } from "../../hooks/useAuth"
import ProfileForm from "./ProfileForm";

const ProfileView = () => {

    const {data, isLoading } = useAuth();
    if(isLoading) return "Cragando...";
    if(data) return <ProfileForm data={data}/>
}

export default ProfileView