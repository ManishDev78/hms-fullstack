import routes from "@/config/route";
import axios from "axios";

const getDashBoardStat = async () => {
    try {
        const res = await axios.get(routes.dashboard,
            {
                headers: {
                    "Content-Type": "application/json"
                },
            }
        );
        return res.data.data
    } catch (error) {
        console.log(error)
        return {
            "employee": 0,
            "presents": 0,
            "absents": 0
        }
    }
}

export {
    getDashBoardStat
}