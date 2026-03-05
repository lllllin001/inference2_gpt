var intro = {
    name: "intro",
    // introduction title
    title: "Stanford NLP Group",
    // introduction text
    text:
     "Welcome to the study!<br><br>In this study, you will read <strong>20 text descriptions</strong> and make judgements about the person being described. For each description, you will answer a multiple choice question and then highlight parts of the text.<br><br>Please pay close attention to the questions, and answer each question carefully. The whole study should take no longer than <strong>15 minutes</strong>.<br><small>If you have any questions or concerns, don't hesitate to contact me at llin001@ucla.edu.</small> ",
     legal_info: 
     `<strong>LEGAL INFORMATION</strong><br><br>
<strong>UNIVERSITY OF CALIFORNIA, LOS ANGELES</strong><br><br>
<strong>STUDY INFORMATION</strong><br>
A Study of Perceiving People<br><br>
Lin Lin & Elisa Kreiss from the Department of Communication at the University of California, Los Angeles are conducting a research study. Your participation in this research study is completely voluntary. By signing this statement you are agreeing you are over the age of 18.<br><br>

<strong>WHAT SHOULD I KNOW ABOUT A RESEARCH STUDY?</strong><br>
\u25CF Someone will explain this research study to you.<br>
\u25CF Whether or not you take part is up to you.<br>
\u25CF You can choose not to take part.<br>
\u25CF You can agree to take part and later change your mind.<br>
\u25CF Your decision will not be held against you.<br>
\u25CF You can ask all the questions you want before you decide.<br><br>

<strong>WHY IS THIS RESEARCH BEING DONE?</strong><br>
You are being asked to participate in this study because the researcher wants to understand how people describe others and make judgments.<br><br>

<strong>HOW LONG WILL THE RESEARCH LAST AND WHAT WILL I NEED TO DO?</strong><br>
Participation will take a total of about 15 minutes. If you volunteer to participate in this study, the researcher will ask you to do the following:<br>
\u25CF Evaluate and describe 10 headshot images.<br>
\u25CF Complete questionnaires about your background.<br><br>

<strong>ARE THERE ANY RISKS IF I PARTICIPATE?</strong><br>
There are no anticipated discomforts or risks.<br><br>

<strong>ARE THERE ANY BENEFITS IF I PARTICIPATE?</strong><br>
You will not directly benefit from your participation in the research. However, the results of the research may help us to better understand what determines people’s judgments of others.<br><br>

<strong>WHAT OTHER CHOICES DO I HAVE IF I DECIDE NOT TO PARTICIPATE?</strong><br>
Your alternative to participating in this research study is to not participate.<br><br>

<strong>HOW WILL INFORMATION ABOUT ME AND MY PARTICIPATION BE KEPT CONFIDENTIAL?</strong><br>
The researchers will do their best to make sure that your private information is kept confidential. Information about you will be handled as confidentially as possible, but participating in research may involve a loss of privacy and the potential for a breach in confidentiality. Study data will be physically and electronically secured. As with any use of electronic means to store data, there is a risk of breach of data security.<br><br>

<strong>Use of personal information that can identify you:</strong><br>
We will not collect any personal information that could identify you.<br><br>

<strong>How information about you will be stored:</strong><br>
The anonymized data collected as part of this study will be stored in a safe and secure location.<br><br>

<strong>People and agencies that will have access to your information:</strong><br>
The research team, authorized UCLA personnel, may have access to study data and records to monitor the study. Research records provided to authorized, non-UCLA personnel will not contain identifiable information about you. Publications and/or presentations that result from this study will not identify you by name.<br><br>

Employees of the University may have access to identifiable information as part of routine processing of your information, such as lab work or processing payment. However, University employees are bound by strict rules of confidentiality.<br><br>

<strong>How long information from the study will be kept:</strong><br>
Any data that might carry a risk of potential de-anonymization will be destroyed within a year after the study. The anonymized data will be stored in a data repository for future research use.<br><br>

<strong>USE OF DATA FOR FUTURE RESEARCH</strong><br>
Your data, including de-identified data, may be kept for use in future research.<br><br>

<strong>WILL I BE PAID FOR MY PARTICIPATION?</strong><br>
You will receive $2.5 for your participation in this study.<br><br>

<strong>UCLA Office of the Human Research Protection Program (OHRPP):</strong><br>
If you have questions about your rights as a research subject, or you have concerns or suggestions and you want to talk to someone other than the researchers, you may contact the UCLA OHRPP by phone: (310) 206-2040; by email: <a href='mailto:participants@research.ucla.edu'>participants@research.ucla.edu</a> or by mail: Box 951406, Los Angeles, CA 90095-1406.<br><br>

<strong>WHAT ARE MY RIGHTS IF I TAKE PART IN THIS STUDY?</strong><br>
\u25CF You can choose whether or not you want to be in this study, and you may withdraw your consent and discontinue participation at any time.<br>
\u25CF Whatever decision you make, there will be no penalty to you, and no loss of benefits to which you were otherwise entitled.<br>
\u25CF You may refuse to answer any questions that you do not want to answer and still remain in the study.<br><br>`,

    // introduction's slide proceeding button text
    buttonText: "Begin experiment",
    // render function renders the view
    render: function() {
        var viewTemplate = $("#intro-view").html();
        
        $("#main").html(
        Mustache.render(viewTemplate, {
                picture: "stimuli/stanford-nlp-logo.jpg",
                title: this.title,
                text: this.text,
                legal_info: this.legal_info,
                button: this.buttonText
            })
        );

        var prolificId = $("#prolific-id");
        var IDform = $("#prolific-id-form");
        var next = $("#next");

        var showNextBtn = function() {
            if (prolificId.val().trim() !== "") {
                next.removeClass("nodisplay");
            } else {
                next.addClass("nodisplay");
            }
        };

        if (config_deploy.deployMethod !== "Prolific") {
            IDform.addClass("nodisplay");
            next.removeClass("nodisplay");
        }

        prolificId.on("keyup", function() {
            showNextBtn();
        });

        prolificId.on("focus", function() {
            showNextBtn();
        });

        // moves to the next view
        next.on("click", function() {
            if (config_deploy.deployMethod === "Prolific") {
                exp.global_data.prolific_id = prolificId.val().trim();
            }

            exp.findNextView();
        });
    },
    // for how many trials should this view be repeated?
    trials: 1
};

var instructions = {
    name: "instructions",
    render: function(CT) {
        var viewTemplate = $("#instructions-view").html();

        $("#main").html(
            Mustache.render(viewTemplate, {})
        );

        var next_button = $("#next");

        next_button.on('click', function () {
            exp.findNextView();
        });

    },
    trials: 1
};

// Component 1: Multiple Choice Question about gender inference
var mcQuestion = {
    name: "mcQuestion",
    render: function(CT) {
        var viewTemplate = $("#mc-question-view").html();
        
        var current_text = exp.trial_info.main_trials[CT];
        
        // Use the gender options randomized once per participant (not per trial)
        var gender_options = exp.trial_info.gender_options;

        $("#main").html(
            Mustache.render(viewTemplate, {
                text_description: current_text.text,
                optionA_text: gender_options[0].text,
                optionA_value: gender_options[0].value,
                optionB_text: gender_options[1].text,
                optionB_value: gender_options[1].value,
                optionC_text: gender_options[2].text,
                optionC_value: gender_options[2].value
            })
        );

        window.scrollTo(0,0);

        var startingTime = Date.now();
        var rt_mc_value = null;
        var selected_answer = null;

        // Handle confirm button for MC question
        $("#confirm-answer").on("click", function(e) {
            selected_answer = $('input[name=gender_answer]:checked').val();
            
            if (!selected_answer) {
                $('#error-mc').css({"display": "block"});
            } else {
                // Capture RT for MC question
                rt_mc_value = (Date.now() - startingTime) / 1000;
                
                // Hide error, disable MC options, hide confirm button
                $('#error-mc').css({"display": "none"});
                $('#confirm-answer').css({"display": "none"});
                $('input[name=gender_answer]').prop('disabled', true);
                
                // Show confidence section and next button
                $('#confidence-section').css({"display": "block"});
                $('#next').css({"display": "block"});
            }
        });

        // Handle next button (after confidence rating)
        $("#next").on("click", function(e) {
            var confidence_rating = $('input[name=confidence]:checked').val();
            
            if (!confidence_rating) {
                $('#error').css({"display": "block"});
            } else {
                // Store the selected answer and MC data temporarily
                exp.trial_info.main_trials[CT].selected_gender = selected_answer;
                exp.trial_info.main_trials[CT].gender_answer = selected_answer;
                exp.trial_info.main_trials[CT].confidence = parseInt(confidence_rating);
                exp.trial_info.main_trials[CT].optionA = gender_options[0].value;
                exp.trial_info.main_trials[CT].optionB = gender_options[1].value;
                exp.trial_info.main_trials[CT].optionC = gender_options[2].value;
                exp.trial_info.main_trials[CT].rt_mc = rt_mc_value;
                
                exp.findNextView();
            }
        });
    },
    trials: 1
};

// Component 2: Highlighting - reasoning for gender inference
var highlightReasoning = {
    name: "highlightReasoning",
    render: function(CT) {
        var viewTemplate = $("#highlight-reasoning-view").html();
        
        var current_text = exp.trial_info.main_trials[CT];
        
        // Get the selected gender from MC question and format it for display
        var selected_gender_value = current_text.selected_gender;
        var gender_display_map = {
            "man": "Man",
            "woman": "Woman",
            "nonbinary": "Non-binary person"
        };
        var selected_gender_display = gender_display_map[selected_gender_value] || selected_gender_value;

        $("#main").html(
            Mustache.render(viewTemplate, {
                text_description: current_text.text,
                selected_gender: selected_gender_display
            })
        );

        window.scrollTo(0,0);

        // HIGHLIGHTING CODE
        var highlighting_activated = true;
        var highlighted_text = [];
        var parentContainerId = "textDescription";
        
        if(!window.CurrentSelection){
            CurrentSelection = {};
        };
        
        CurrentSelection.Selector = {};
        
        CurrentSelection.Selector.getSelected = function(){
            var sel = '';
            if(window.getSelection){
                sel = window.getSelection();
            } else if(document.getSelection){
                sel = document.getSelection();
            } else if(document.selection){
                sel = document.selection.createRange();
            }
            return sel;
        };
        
        CurrentSelection.Selector.mouseup = function() {
            var st = CurrentSelection.Selector.getSelected();
            if(document.selection && !window.getSelection) {
                // IE compatibility
            } else if (highlighting_activated) {
                var range = st.getRangeAt(0);
                var selectedText = range.toString().trim();
                
                if(selectedText.length > 0) {
                    var newNode = document.createElement("span");
                    newNode.setAttribute("class", "selectedText");
                    range.surroundContents(newNode);
                    
                    var getTitle = newNode.innerHTML;
                    newNode.setAttribute("title", getTitle);
                    
                    highlighted_text.push(newNode.getAttribute("title"));
                    highlighted_text.push("||");
                }
                
                if (window.getSelection) {
                    window.getSelection().removeAllRanges();
                } else if (document.selection){ 
                    document.selection.empty();
                }
            }
        }
        
        $(function(){
            $("#"+parentContainerId).bind("mouseup", CurrentSelection.Selector.mouseup);
        });

        $("#erase").on("click", function() {
            highlighted_text = [];
            $('span.selectedText').contents().unwrap();
        });

        $("#next").on("click", function() {
            if (highlighted_text.length >= 1){
                var rt_highlight1 = Date.now();
                
                // Store highlighting data temporarily
                exp.trial_info.main_trials[CT].highlighted_reasoning = highlighted_text;
                exp.trial_info.main_trials[CT].text_with_highlights_reasoning = $("#textDescription")[0].outerHTML;
                exp.trial_info.main_trials[CT].rt_highlight_reasoning = (rt_highlight1 - startingTime) / 1000;
                
                exp.findNextView();
            } else {  
                $("#error").css({"display": "block"});
            }
        });

        var startingTime = Date.now();
    },
    trials: 1
};

// Component 3: Highlighting - confusion about gender inference
var highlightConfusion = {
    name: "highlightConfusion",
    render: function(CT) {
        var viewTemplate = $("#highlight-confusion-view").html();
        
        var current_text = exp.trial_info.main_trials[CT];

        $("#main").html(
            Mustache.render(viewTemplate, {
                text_description: current_text.text
            })
        );

        window.scrollTo(0,0);

        // HIGHLIGHTING CODE
        var highlighting_activated = true;
        var highlighted_text = [];
        var parentContainerId = "textDescription";
        
        if(!window.CurrentSelection){
            CurrentSelection = {};
        };
        
        CurrentSelection.Selector = {};
        
        CurrentSelection.Selector.getSelected = function(){
            var sel = '';
            if(window.getSelection){
                sel = window.getSelection();
            } else if(document.getSelection){
                sel = document.getSelection();
            } else if(document.selection){
                sel = document.selection.createRange();
            }
            return sel;
        };
        
        CurrentSelection.Selector.mouseup = function() {
            var st = CurrentSelection.Selector.getSelected();
            if(document.selection && !window.getSelection) {
                // IE compatibility
            } else if (highlighting_activated) {
                var range = st.getRangeAt(0);
                var selectedText = range.toString().trim();
                
                if(selectedText.length > 0) {
                    var newNode = document.createElement("span");
                    newNode.setAttribute("class", "selectedText");
                    range.surroundContents(newNode);
                    
                    var getTitle = newNode.innerHTML;
                    newNode.setAttribute("title", getTitle);
                    
                    highlighted_text.push(newNode.getAttribute("title"));
                    highlighted_text.push("||");
                }
                
                if (window.getSelection) {
                    window.getSelection().removeAllRanges();
                } else if (document.selection){ 
                    document.selection.empty();
                }
            }
        }
        
        $(function(){
            $("#"+parentContainerId).bind("mouseup", CurrentSelection.Selector.mouseup);
        });

        $("#erase").on("click", function() {
            highlighted_text = [];
            $('span.selectedText').contents().unwrap();
        });

        $("#next").on("click", function() {
            // Allow skipping this one if no confusion
            var rt_highlight2 = Date.now();
            
            // Combine all data from the three components into one row
            var trial_data = {
                trial_number: CT + 1,
                trial_id: current_text.description_id,
                text_description: current_text.text,
                gender_answer: current_text.gender_answer,
                confidence: current_text.confidence,
                optionA: current_text.optionA,
                optionB: current_text.optionB,
                optionC: current_text.optionC,
                rt_mc: current_text.rt_mc,
                highlighted_reasoning: current_text.highlighted_reasoning,
                text_with_highlights_reasoning: current_text.text_with_highlights_reasoning,
                rt_highlight_reasoning: current_text.rt_highlight_reasoning,
                highlighted_confusion: highlighted_text,
                text_with_highlights_confusion: $("#textDescription")[0].outerHTML,
                rt_highlight_confusion: (rt_highlight2 - startingTime) / 1000
            };
            
            exp.trial_data.push(trial_data);
            exp.findNextView();
        });

        var startingTime = Date.now();
    },
    trials: 1
};


var postTest = {
    name: "postTest",
    title: "Additional Info",
    text:
        "Answering the following questions is optional, but will help us understand your answers.",
    buttonText: "Continue",
    render: function() {
        var viewTemplate = $("#post-test-view").html();
        $("#main").html(
            Mustache.render(viewTemplate, {
                title: this.title,
                text: this.text,
                buttonText: this.buttonText
            })
        );

        $("#next").on("click", function(e) {
            // prevents the form from submitting
            e.preventDefault();

            // records the post test info
            exp.global_data.HitCorrect = $("#HitCorrect").val();
            exp.global_data.age = $("#age").val();
            exp.global_data.gender = $("#gender").val();
            exp.global_data.other_gender = $("#other-gender").val();
            // exp.global_data.education = $("#education").val();
            exp.global_data.languages = $("#languages").val();
            exp.global_data.enjoyment = $("#enjoyment").val();
            exp.global_data.comments = $("#comments")
                .val()
                .trim();
            // exp.global_data.difficulties = $("#difficulties")
            //     .val()
            //     .trim();
            exp.global_data.endTime = Date.now();
            exp.global_data.timeSpent =
                (exp.global_data.endTime - exp.global_data.startTime) / 60000;

            // moves to the next view
            exp.findNextView();
        });
    },
    trials: 1
};

var thanks = {
    name: "thanks",
    message: "Thank you for taking part in this experiment!",
    render: function() {
        var viewTemplate = $("#thanks-view").html();

        // what is seen on the screen depends on the used deploy method
        //    normally, you do not need to modify this
        if (
            config_deploy.is_MTurk ||
            config_deploy.deployMethod === "directLink"
        ) {
            // updates the fields in the hidden form with info for the MTurk's server
            $("#main").html(
                Mustache.render(viewTemplate, {
                    thanksMessage: this.message
                })
            );
        } else if (config_deploy.deployMethod === "Prolific") {
            $("main").html(
                Mustache.render(viewTemplate, {
                    thanksMessage: this.message,
                    extraMessage:
                        "Please press the button below to confirm that you completed the experiment with Prolific. Your completion code is C1KNH7KI.<br />" +
                        "<a href=" +
                        config_deploy.prolificURL +
                        ' class="prolific-url">Confirm</a>'
                })
            );
        } else if (config_deploy.deployMethod === "debug") {
            $("main").html(Mustache.render(viewTemplate, {}));
        } else {
            console.log("no such config_deploy.deployMethod");
        }

        exp.submit();
    },
    trials: 1
};

function toggleTextbox() {
    var genderSelect = document.getElementById("gender");
    var otherGenderContainer = document.getElementById("other-gender-container");

    if (genderSelect.value === "other") {
        otherGenderContainer.style.display = "block"; // Show textbox
    } else {
        otherGenderContainer.style.display = "none"; // Hide textbox
    }
}

