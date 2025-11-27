import axios, { isAxiosError } from "axios";

import type { Event, EventForm } from "../types";
import type { ifError } from "assert";

export async function getEvents() {
  try {
    const { data } = await axios.get("http://localhost:8080/api/eventos");
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }
  }
}

export async function getEventById(eventId: Event["id"]) {
  try {
    const { data } = await axios.get(
      `http://localhost:8080/api/eventos/${eventId}`
    );
    console.log(data);
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }
  }
}

export async function createEvent(formData: EventForm) {
  try {
    const { data } = await axios.post(
      `http://localhost:8080/api/eventos`,
      formData
    );
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }
  }
}

type updateEventProps = {
  id: Event["id"];
  formdata: EventForm;
};
export async function updateEvent({ id, formdata }: updateEventProps) {
  try {
    const { data } = await axios.put(
      `http://localhost:8080/api/eventos/${id}`,
      formdata
    );
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }
  }
}

export async function deleteEvent(eventId: Event["id"]) {
  try {
    const { data } = await axios.delete(
      `http://localhost:8080/api/eventos/${eventId}`
    );
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }
  }
}
