
import { Gesture } from "./types";

export const SUPPORTED_GESTURES: Gesture[] = [
  Gesture.SCROLL_UP,
  Gesture.SCROLL_DOWN,
  Gesture.CLICK,
  Gesture.OPEN_PALM,
  Gesture.THUMBS_UP,
  Gesture.VICTORY,
];

export const GEMINI_PROMPT = `You are an expert in hand gesture recognition. Analyze the image provided and identify the hand gesture.

Respond ONLY with a single JSON object. This object must have a key "gesture".

The value for "gesture" must be one of the following strings:
- "SCROLL_UP": An open hand with palm facing the camera, fingers pointing up.
- "SCROLL_DOWN": An open hand with palm facing the camera, fingers pointing down.
- "CLICK": A single index finger pointing forward, as if to click something.
- "OPEN_PALM": An open hand, palm facing forward, fingers together, like a 'stop' gesture.
- "THUMBS_UP": A classic thumbs-up gesture.
- "VICTORY": A 'V' sign made with the index and middle fingers.
- "NONE": If no hand or no recognizable gesture from the list is detected.

Do not include any other text, explanations, or markdown formatting. Your entire response must be only the JSON object.
Example response for a thumbs-up gesture:
{"gesture": "THUMBS_UP"}
`;
