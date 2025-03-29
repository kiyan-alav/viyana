import axiosInstance from "@/utils/axios";
import { DETAILS_ACCOUNT } from "@/services/endPoints";

export interface ChangeAccountInfoParams {
  id: string;
  userInfoData: FormData;
}

export const changeAccountInfo = async function (
  data: ChangeAccountInfoParams
) {
  return await axiosInstance.patch(
    `${DETAILS_ACCOUNT}/${data.id}`,
    data.userInfoData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
};
