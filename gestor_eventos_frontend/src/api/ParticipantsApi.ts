import axios, { isAxiosError } from "axios";
import type { ParticipantForm } from "../types";

export async function getParticipants() {
  try {
    const { data } = await axios("http://localhost:8080/api/participantes");
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      console.log(error.response.data.error);
    }
  }
}

export async function createParticipant(formdata: ParticipantForm) {
  try {
    const { data } = await axios.post(
      "http://localhost:8080/api/participantes",
      formdata
    );
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      console.log(error.response.data.error);
    }
  }
}
