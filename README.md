# Interior Design Visualiser & AI Summary Assistant

## Project Overview

This project is an interactive interior design visualiser built with SvelteKit. Users can customise room elements such as flooring, wall finishes, furniture, lighting, and materials while receiving intelligent design feedback through an AI-assisted summary system.

The application analyses user selections and generates:

* Design compatibility insights
* Cost implications
* Missing selections
* Material maintenance considerations
* Recommended next actions

The AI summary feature is implemented using a rule-based recommendation engine designed to simulate AI-assisted analysis without requiring external AI APIs.

---

## Technologies Used

* SvelteKit
* JavaScript
* HTML/CSS
* Vite
* Custom rule-based AI summary engine

---

## Features

* Interactive room customisation
* Dynamic catalogue selections
* Cost estimation system
* Design compatibility analysis
* AI-assisted summary generation
* Smart recommendations and warnings
* Style and material analysis

---

Setup Instructions

# 1. Clone the Repository

git clone <repository-url>

# 2. Navigate to Project Folder

cd <project-folder>

# 3. Install Dependencies

npm install

---

## Running the Application Locally

Start the development server:

npm run dev

Then open:

http://localhost:5173

---

## AI Summary System

The AI summary feature uses a rule-based logic engine that evaluates:

* Selected materials
* Cost categories
* Lighting availability
* Design compatibility
* Material maintenance requirements
* Style conflicts
* Missing selections

Example logic:

* Marble materials increase estimated cost
* Dark flooring + dark walls may reduce room brightness
* Missing lighting triggers recommendations
* Luxury and industrial combinations generate style warnings

This approach was chosen to provide deterministic and explainable outputs without relying on third-party AI APIs.

---

## Assumptions Made

* Users select one option per category
* Catalogue data contains predefined tags, tones, and cost levels
* Cost estimates are simplified into Low, Medium, and High categories
* The AI summary is intended for design guidance only and not professional interior design consultation

---

## Testing Instructions

### Manual Testing

1. Launch the application
2. Select room materials and finishes
3. Click the "Generate AI Summary" button
4. Verify:

   * Cost estimation updates correctly
   * Missing selections are detected
   * Compatibility warnings appear
   * Recommendations are generated dynamically

### Example Test Cases

#### Test Case 1

* Select dark flooring
* Select dark wall finish

Expected:

* Warning about darker room appearance

#### Test Case 2

* Leave lighting unselected

Expected:

* Recommendation to add lighting

#### Test Case 3

* Select luxury materials such as marble

Expected:

* High cost implication warning

---

## Limitations

* AI summaries are rule-based and not powered by a real LLM
* Recommendations are dependent on predefined catalogue tags
* No persistence/database integration
* No real-time supplier pricing
* Limited style detection logic

---

## Future Improvements

* Integrate OpenAI or local LLM support
* Add user authentication
* Save and export design reports
* Add mood board generation
* Improve style detection using machine learning
* Add real-time pricing APIs
* Add image-based room previews
* Support multi-room projects

---

## Notes

This project focuses on combining interactive UI/UX with intelligent recommendation systems using lightweight frontend architecture and explainable logic-based AI techniques.
