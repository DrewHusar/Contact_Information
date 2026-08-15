export default class Dob extends Date {

    constructor(dateString) {

        // Handle an empty date.
        if (!dateString) {
            super(NaN);
            return;
        }

        // Add a local time so the date doesn't
        // shift because of time zones.
        if (!dateString.includes("T")) {
            dateString += "T00:00:00";
        }

        super(dateString);
    }


    get isInvalid() {

        return Number.isNaN(this.getTime());
    }


    get isNotInPast() {

        if (this.isInvalid) {
            return false;
        }

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const birthday = new Date(this);

        birthday.setHours(0, 0, 0, 0);

        return birthday >= today;
    }


    toUniversalFormatString() {

        if (this.isInvalid) {
            return "";
        }

        const year = this.getFullYear();

        const month = String(
            this.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            this.getDate()
        ).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }


    toDateString() {

        if (this.isInvalid) {
            return "";
        }

        return super.toDateString();
    }
}