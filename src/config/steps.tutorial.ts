
import { Step } from "react-joyride";

// A shared step that spells out PikDB's access tiers so users understand which
// features are available to them. Shown near the end of every tour.
const accessTiersStep: Step = {
    target: "body",
    placement: "center",
    content:
        "A quick note on access levels:\n\n• Without signing in — upload up to 100 MB total; your images stay on this device.\n• Guest login — adds end-to-end encrypted group rooms and folders (still 100 MB personal / 50 MB group).\n• Full account — unlimited storage, folders, and password-protected (secured) files.\n\nSign in any time to keep your earlier uploads and unlock more.",
    disableBeacon: true,
};


export const uploadSteps: Step[] = [
    {
        target: "body",
        placement: "center",
        content: "Welcome! This quick tutorial will guide you to upload an image.",
        disableBeacon: true
    }, {
        target: ".upload-zone",
        content: "Now go ahead and click it to choose your image file.",
    }, {
        target: ".uploading-file",
        content: "This section shows the file being uploaded.",
        disableOverlay: true, // Prevents blackout if not found
        spotlightClicks: true // Allows clicking even if overlay is present
    }, {
        target: ".uploaded-file",
        content: "Click on this to get window to copy or view the image link.",
    }, {
        target: ".secure-upload",
        content: "Want it private? Turn on 'Secure with password' to lock an upload. This is a full-account feature — guests and visitors who aren't signed in are asked to sign in first.",
        disableOverlay: true,
        spotlightClicks: true,
    }, {
        target: ".side-nav-dashboard",
        content: "You can visit your dashboard to view all your uploads anytime.",
    },
    accessTiersStep,
];



export const dashboardSteps: Step[] = [
    {
        target: "body",
        placement: "center",
        content: "Welcome! This quick tutorial will guide you to through dashboard's options.",
        disableBeacon: true
    }, {
        target: ".search-zone",
        content: "This is search zone, where you can search and easily get the image with image name.",
    }, {
        target: ".list-grid",
        content: "This provides you option to change view as per the need, you can opt for list view or grid view in one click.",
    }, {
        target: ".collection",
        content: "This is where the collection of all the uploaded images could be viewed.",
    }, {
        target: ".collection-item",
        content: "Click on any such item to view its details, copy the links.",
        disableOverlay: true, // Prevents blackout if not found
        spotlightClicks: true // Allows clicking even if overlay is present
    }, {
        target: ".favorite",
        content: "Click on this to mark the image as favorite, so you can easily find it later.",
    }, {
        target: ".secure",
        content: "The lock protects a file with a password. It's a full-account feature — guests and not-signed-in visitors are prompted to sign in.",
        disableOverlay: true,
        spotlightClicks: true,
    }, {
        target: ".delete",
        content: "Click on this to delete the image from your collection.",
    },
    accessTiersStep,
];



export const groupRoomSteps: Step[] = [
    {
        target: "body",
        placement: "center",
        content: "Welcome to Group Rooms! These are end-to-end encrypted spaces where you can share images privately with a team — only members can see what's inside.",
        disableBeacon: true
    }, {
        target: ".group-create-btn",
        content: "Click here to create a new encrypted group room. Give it a name, set privacy, and you're ready to collaborate.",
    }, {
        target: ".group-join-btn",
        content: "Already have a room code? Use this to join an existing group room shared with you.",
    }, {
        target: ".group-room-list",
        content: "Every room you create or join appears here. Open one to share images and chat securely with members.",
        disableOverlay: true,
        spotlightClicks: true
    }, {
        target: "body",
        placement: "center",
        content: "Group rooms need at least a guest login — a full account isn't required. Not signed in yet? You'll be asked to sign in or continue as a guest when you open or create a room.",
        disableBeacon: true,
    },
    accessTiersStep,
];



export const groupRoomIdSteps: Step[] = [
    {
        target: "body",
        placement: "center",
        content: "This is your group room — an end-to-end encrypted space. Only members can see the images shared here.",
        disableBeacon: true,
    }, {
        target: ".group-image-list",
        content: "Shared images appear here. Click any image to preview, copy its link, or download it.",
        disableOverlay: true,
        spotlightClicks: true,
    }, {
        target: ".group-members-panel",
        content: "Members of this room are listed here, so you always know who can see what you share.",
        disableOverlay: true,
        spotlightClicks: true,
    }, {
        target: "body",
        placement: "center",
        content: "Use the upload button in the room header to share an image with everyone, and the search to find a specific one. A guest login is enough to take part — a full account isn't required for group rooms.",
        disableBeacon: true,
    },
];
