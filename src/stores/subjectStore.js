import { defineStore } from "pinia";
import client from "../api/api";

export const useSubjectStore = defineStore("subjects", {

    state: () => ({
        subjects: []
    }),

    actions: {

        async fetchSubjects() {
            const res = await client.get("/subjects");
            this.subjects = res.data["member"];
        }

    }

});