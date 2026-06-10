import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Delete Lexicon",
					"value": "Delete Lexicon",
					"action": "Delete Lexicon",
					"description": "<p>Deletes the specified pronunciation lexicon stored in an Amazon Web Services Region. A lexicon which has been deleted is not available for speech synthesis, nor is it possible to retrieve it using either the <code>GetLexicon</code> or <code>ListLexicon</code> APIs.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html\">Managing Lexicons</a>.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/lexicons/{{$parameter[\"LexiconName\"]}}"
						}
					}
				},
				{
					"name": "Get Lexicon",
					"value": "Get Lexicon",
					"action": "Get Lexicon",
					"description": "Returns the content of the specified pronunciation lexicon stored in an Amazon Web Services Region. For more information, see <a href=\"https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html\">Managing Lexicons</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/lexicons/{{$parameter[\"LexiconName\"]}}"
						}
					}
				},
				{
					"name": "Put Lexicon",
					"value": "Put Lexicon",
					"action": "Put Lexicon",
					"description": "<p>Stores a pronunciation lexicon in an Amazon Web Services Region. If a lexicon with the same name already exists in the region, it is overwritten by the new lexicon. Lexicon operations have eventual consistency, therefore, it might take some time before the lexicon is available to the SynthesizeSpeech operation.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html\">Managing Lexicons</a>.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/lexicons/{{$parameter[\"LexiconName\"]}}"
						}
					}
				},
				{
					"name": "Describe Voices",
					"value": "Describe Voices",
					"action": "Describe Voices",
					"description": "<p>Returns the list of voices that are available for use when requesting speech synthesis. Each voice speaks a specified language, is either male or female, and is identified by an ID, which is the ASCII version of the voice name. </p> <p>When synthesizing speech ( <code>SynthesizeSpeech</code> ), you provide the voice ID for the voice you want from the list of voices returned by <code>DescribeVoices</code>.</p> <p>For example, you want your news reader application to read news in a specific language, but giving a user the option to choose the voice. Using the <code>DescribeVoices</code> operation you can provide the user with a list of available voices to select from.</p> <p> You can optionally specify a language code to filter the available voices. For example, if you specify <code>en-US</code>, the operation returns a list of all available US English voices. </p> <p>This operation requires permissions to perform the <code>polly:DescribeVoices</code> action.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/voices"
						}
					}
				},
				{
					"name": "Get Speech Synthesis Task",
					"value": "Get Speech Synthesis Task",
					"action": "Get Speech Synthesis Task",
					"description": "Retrieves a specific SpeechSynthesisTask object based on its TaskID. This object contains information about the given speech synthesis task, including the status of the task, and a link to the S3 bucket containing the output of the task.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/synthesisTasks/{{$parameter[\"TaskId\"]}}"
						}
					}
				},
				{
					"name": "List Lexicons",
					"value": "List Lexicons",
					"action": "List Lexicons",
					"description": "Returns a list of pronunciation lexicons stored in an Amazon Web Services Region. For more information, see <a href=\"https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html\">Managing Lexicons</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/lexicons"
						}
					}
				},
				{
					"name": "List Speech Synthesis Tasks",
					"value": "List Speech Synthesis Tasks",
					"action": "List Speech Synthesis Tasks",
					"description": "Returns a list of SpeechSynthesisTask objects ordered by their creation date. This operation can filter the tasks by their status, for example, allowing users to list only tasks that are completed.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/synthesisTasks"
						}
					}
				},
				{
					"name": "Start Speech Synthesis Task",
					"value": "Start Speech Synthesis Task",
					"action": "Start Speech Synthesis Task",
					"description": "Allows the creation of an asynchronous synthesis task, by starting a new <code>SpeechSynthesisTask</code>. This operation requires all the standard information needed for speech synthesis, plus the name of an Amazon S3 bucket for the service to store the output of the synthesis task and two optional parameters (<code>OutputS3KeyPrefix</code> and <code>SnsTopicArn</code>). Once the synthesis task is created, this operation will return a <code>SpeechSynthesisTask</code> object, which will include an identifier of this task as well as the current status. The <code>SpeechSynthesisTask</code> object is available for 72 hours after starting the asynchronous synthesis task.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/synthesisTasks"
						}
					}
				},
				{
					"name": "Synthesize Speech",
					"value": "Synthesize Speech",
					"action": "Synthesize Speech",
					"description": "Synthesizes UTF-8 input, plain text or SSML, to a stream of bytes. SSML input must be valid, well-formed SSML. Some alphabets might not be available with all the voices (for example, Cyrillic might not be read at all by English voices) unless phoneme mapping is used. For more information, see <a href=\"https://docs.aws.amazon.com/polly/latest/dg/how-text-to-speech-works.html\">How it Works</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/speech"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1/lexicons/{LexiconName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lexicon"
					]
				}
			}
		},
		{
			"displayName": "Lexicon Name",
			"name": "LexiconName",
			"required": true,
			"description": "The name of the lexicon to delete. Must be an existing lexicon in the region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lexicon"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Lexicon"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/lexicons/{LexiconName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lexicon"
					]
				}
			}
		},
		{
			"displayName": "Lexicon Name",
			"name": "LexiconName",
			"required": true,
			"description": "Name of the lexicon.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lexicon"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Lexicon"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/lexicons/{LexiconName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Lexicon"
					]
				}
			}
		},
		{
			"displayName": "Lexicon Name",
			"name": "LexiconName",
			"required": true,
			"description": "Name of the lexicon. The name must follow the regular express format [0-9A-Za-z]{1,20}. That is, the name is a case-sensitive alphanumeric string up to 20 characters long. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Lexicon"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "Content",
			"type": "string",
			"default": "",
			"description": "Content of the PLS lexicon as string data.",
			"routing": {
				"send": {
					"property": "Content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Lexicon"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Lexicon"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/voices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Voices"
					]
				}
			}
		},
		{
			"displayName": "Engine",
			"name": "Engine",
			"description": "Specifies the engine (<code>standard</code> or <code>neural</code>) used by Amazon Polly when processing input text for speech synthesis. ",
			"default": "standard",
			"type": "options",
			"options": [
				{
					"name": "Standard",
					"value": "standard"
				},
				{
					"name": "Neural",
					"value": "neural"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Engine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Voices"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "LanguageCode",
			"description": " The language identification tag (ISO 639 code for the language name-ISO 3166 country code) for filtering the list of voices returned. If you don't specify this optional parameter, all available voices are returned. ",
			"default": "arb",
			"type": "options",
			"options": [
				{
					"name": "Arb",
					"value": "arb"
				},
				{
					"name": "Cmn CN",
					"value": "cmn-CN"
				},
				{
					"name": "Cy GB",
					"value": "cy-GB"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En GB WLS",
					"value": "en-GB-WLS"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es MX",
					"value": "es-MX"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "Is IS",
					"value": "is-IS"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Nb NO",
					"value": "nb-NO"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Pl PL",
					"value": "pl-PL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ro RO",
					"value": "ro-RO"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "Ca ES",
					"value": "ca-ES"
				},
				{
					"name": "De AT",
					"value": "de-AT"
				},
				{
					"name": "Yue CN",
					"value": "yue-CN"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Fi FI",
					"value": "fi-FI"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "LanguageCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Voices"
					]
				}
			}
		},
		{
			"displayName": "Include Additional Language Codes",
			"name": "IncludeAdditionalLanguageCodes",
			"description": "Boolean value indicating whether to return any bilingual voices that use the specified language as an additional language. For instance, if you request all languages that use US English (es-US), and there is an Italian voice that speaks both Italian (it-IT) and US English, that voice will be included if you specify <code>yes</code> but not if you specify <code>no</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeAdditionalLanguageCodes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Voices"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "An opaque pagination token returned from the previous <code>DescribeVoices</code> operation. If present, this indicates where to continue the listing.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Voices"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Voices"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/synthesisTasks/{TaskId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "TaskId",
			"required": true,
			"description": "The Amazon Polly generated identifier for a speech synthesis task.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/lexicons",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lexicons"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "An opaque pagination token returned from previous <code>ListLexicons</code> operation. If present, indicates where to continue the list of lexicons.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lexicons"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lexicons"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/synthesisTasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Speech Synthesis Tasks"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Maximum number of speech synthesis tasks returned in a List operation.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Speech Synthesis Tasks"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "The pagination token to use in the next request to continue the listing of speech synthesis tasks. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Speech Synthesis Tasks"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "Status of the speech synthesis tasks returned in a List operation",
			"default": "scheduled",
			"type": "options",
			"options": [
				{
					"name": "Scheduled",
					"value": "scheduled"
				},
				{
					"name": "In Progress",
					"value": "inProgress"
				},
				{
					"name": "Completed",
					"value": "completed"
				},
				{
					"name": "Failed",
					"value": "failed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Speech Synthesis Tasks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Speech Synthesis Tasks"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/synthesisTasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Engine",
			"name": "Engine",
			"type": "options",
			"default": "standard",
			"description": "Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.",
			"options": [
				{
					"name": "Standard",
					"value": "standard"
				},
				{
					"name": "Neural",
					"value": "neural"
				}
			],
			"routing": {
				"send": {
					"property": "Engine",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "arb",
			"description": "<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href=\"https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html\">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>",
			"options": [
				{
					"name": "Arb",
					"value": "arb"
				},
				{
					"name": "Cmn CN",
					"value": "cmn-CN"
				},
				{
					"name": "Cy GB",
					"value": "cy-GB"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En GB WLS",
					"value": "en-GB-WLS"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es MX",
					"value": "es-MX"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "Is IS",
					"value": "is-IS"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Nb NO",
					"value": "nb-NO"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Pl PL",
					"value": "pl-PL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ro RO",
					"value": "ro-RO"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "Ca ES",
					"value": "ca-ES"
				},
				{
					"name": "De AT",
					"value": "de-AT"
				},
				{
					"name": "Yue CN",
					"value": "yue-CN"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Fi FI",
					"value": "fi-FI"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Lexicon Names",
			"name": "LexiconNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ",
			"routing": {
				"send": {
					"property": "LexiconNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Format",
			"name": "OutputFormat",
			"type": "options",
			"default": "json",
			"description": "The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ",
			"options": [
				{
					"name": "JSON",
					"value": "json"
				},
				{
					"name": "Mp 3",
					"value": "mp3"
				},
				{
					"name": "Ogg Vorbis",
					"value": "ogg_vorbis"
				},
				{
					"name": "Pcm",
					"value": "pcm"
				}
			],
			"routing": {
				"send": {
					"property": "OutputFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output S 3 Bucket Name",
			"name": "OutputS3BucketName",
			"type": "string",
			"default": "",
			"description": "Amazon S3 bucket name to which the output file will be saved.",
			"routing": {
				"send": {
					"property": "OutputS3BucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Output S 3 Key Prefix",
			"name": "OutputS3KeyPrefix",
			"type": "string",
			"default": "",
			"description": "The Amazon S3 key prefix for the output speech file.",
			"routing": {
				"send": {
					"property": "OutputS3KeyPrefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Sample Rate",
			"name": "SampleRate",
			"type": "string",
			"default": "",
			"description": "<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are \"8000\", \"16000\", \"22050\", and \"24000\". The default value for standard voices is \"22050\". The default value for neural voices is \"24000\".</p> <p>Valid values for pcm are \"8000\" and \"16000\" The default value is \"16000\". </p>",
			"routing": {
				"send": {
					"property": "SampleRate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Sns Topic Arn",
			"name": "SnsTopicArn",
			"type": "string",
			"default": "",
			"description": "ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.",
			"routing": {
				"send": {
					"property": "SnsTopicArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Speech Mark Types",
			"name": "SpeechMarkTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The type of speech marks returned for the input text.",
			"routing": {
				"send": {
					"property": "SpeechMarkTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "Text",
			"type": "string",
			"default": "",
			"description": "The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ",
			"routing": {
				"send": {
					"property": "Text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Text Type",
			"name": "TextType",
			"type": "options",
			"default": "ssml",
			"description": "Specifies whether the input text is plain text or SSML. The default value is plain text. ",
			"options": [
				{
					"name": "Ssml",
					"value": "ssml"
				},
				{
					"name": "Text",
					"value": "text"
				}
			],
			"routing": {
				"send": {
					"property": "TextType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Voice ID",
			"name": "VoiceId",
			"type": "options",
			"default": "Aditi",
			"description": "Voice ID to use for the synthesis. ",
			"options": [
				{
					"name": "Aditi",
					"value": "Aditi"
				},
				{
					"name": "Amy",
					"value": "Amy"
				},
				{
					"name": "Astrid",
					"value": "Astrid"
				},
				{
					"name": "Bianca",
					"value": "Bianca"
				},
				{
					"name": "Brian",
					"value": "Brian"
				},
				{
					"name": "Camila",
					"value": "Camila"
				},
				{
					"name": "Carla",
					"value": "Carla"
				},
				{
					"name": "Carmen",
					"value": "Carmen"
				},
				{
					"name": "Celine",
					"value": "Celine"
				},
				{
					"name": "Chantal",
					"value": "Chantal"
				},
				{
					"name": "Conchita",
					"value": "Conchita"
				},
				{
					"name": "Cristiano",
					"value": "Cristiano"
				},
				{
					"name": "Dora",
					"value": "Dora"
				},
				{
					"name": "Emma",
					"value": "Emma"
				},
				{
					"name": "Enrique",
					"value": "Enrique"
				},
				{
					"name": "Ewa",
					"value": "Ewa"
				},
				{
					"name": "Filiz",
					"value": "Filiz"
				},
				{
					"name": "Gabrielle",
					"value": "Gabrielle"
				},
				{
					"name": "Geraint",
					"value": "Geraint"
				},
				{
					"name": "Giorgio",
					"value": "Giorgio"
				},
				{
					"name": "Gwyneth",
					"value": "Gwyneth"
				},
				{
					"name": "Hans",
					"value": "Hans"
				},
				{
					"name": "Ines",
					"value": "Ines"
				},
				{
					"name": "Ivy",
					"value": "Ivy"
				},
				{
					"name": "Jacek",
					"value": "Jacek"
				},
				{
					"name": "Jan",
					"value": "Jan"
				},
				{
					"name": "Joanna",
					"value": "Joanna"
				},
				{
					"name": "Joey",
					"value": "Joey"
				},
				{
					"name": "Justin",
					"value": "Justin"
				},
				{
					"name": "Karl",
					"value": "Karl"
				},
				{
					"name": "Kendra",
					"value": "Kendra"
				},
				{
					"name": "Kevin",
					"value": "Kevin"
				},
				{
					"name": "Kimberly",
					"value": "Kimberly"
				},
				{
					"name": "Lea",
					"value": "Lea"
				},
				{
					"name": "Liv",
					"value": "Liv"
				},
				{
					"name": "Lotte",
					"value": "Lotte"
				},
				{
					"name": "Lucia",
					"value": "Lucia"
				},
				{
					"name": "Lupe",
					"value": "Lupe"
				},
				{
					"name": "Mads",
					"value": "Mads"
				},
				{
					"name": "Maja",
					"value": "Maja"
				},
				{
					"name": "Marlene",
					"value": "Marlene"
				},
				{
					"name": "Mathieu",
					"value": "Mathieu"
				},
				{
					"name": "Matthew",
					"value": "Matthew"
				},
				{
					"name": "Maxim",
					"value": "Maxim"
				},
				{
					"name": "Mia",
					"value": "Mia"
				},
				{
					"name": "Miguel",
					"value": "Miguel"
				},
				{
					"name": "Mizuki",
					"value": "Mizuki"
				},
				{
					"name": "Naja",
					"value": "Naja"
				},
				{
					"name": "Nicole",
					"value": "Nicole"
				},
				{
					"name": "Olivia",
					"value": "Olivia"
				},
				{
					"name": "Penelope",
					"value": "Penelope"
				},
				{
					"name": "Raveena",
					"value": "Raveena"
				},
				{
					"name": "Ricardo",
					"value": "Ricardo"
				},
				{
					"name": "Ruben",
					"value": "Ruben"
				},
				{
					"name": "Russell",
					"value": "Russell"
				},
				{
					"name": "Salli",
					"value": "Salli"
				},
				{
					"name": "Seoyeon",
					"value": "Seoyeon"
				},
				{
					"name": "Takumi",
					"value": "Takumi"
				},
				{
					"name": "Tatyana",
					"value": "Tatyana"
				},
				{
					"name": "Vicki",
					"value": "Vicki"
				},
				{
					"name": "Vitoria",
					"value": "Vitoria"
				},
				{
					"name": "Zeina",
					"value": "Zeina"
				},
				{
					"name": "Zhiyu",
					"value": "Zhiyu"
				},
				{
					"name": "Aria",
					"value": "Aria"
				},
				{
					"name": "Ayanda",
					"value": "Ayanda"
				},
				{
					"name": "Arlet",
					"value": "Arlet"
				},
				{
					"name": "Hannah",
					"value": "Hannah"
				},
				{
					"name": "Arthur",
					"value": "Arthur"
				},
				{
					"name": "Daniel",
					"value": "Daniel"
				},
				{
					"name": "Liam",
					"value": "Liam"
				},
				{
					"name": "Pedro",
					"value": "Pedro"
				},
				{
					"name": "Kajal",
					"value": "Kajal"
				},
				{
					"name": "Hiujin",
					"value": "Hiujin"
				},
				{
					"name": "Laura",
					"value": "Laura"
				},
				{
					"name": "Elin",
					"value": "Elin"
				},
				{
					"name": "Ida",
					"value": "Ida"
				},
				{
					"name": "Suvi",
					"value": "Suvi"
				},
				{
					"name": "Ola",
					"value": "Ola"
				},
				{
					"name": "Hala",
					"value": "Hala"
				},
				{
					"name": "Andres",
					"value": "Andres"
				},
				{
					"name": "Sergio",
					"value": "Sergio"
				},
				{
					"name": "Remi",
					"value": "Remi"
				},
				{
					"name": "Adriano",
					"value": "Adriano"
				},
				{
					"name": "Thiago",
					"value": "Thiago"
				},
				{
					"name": "Ruth",
					"value": "Ruth"
				},
				{
					"name": "Stephen",
					"value": "Stephen"
				},
				{
					"name": "Kazuha",
					"value": "Kazuha"
				},
				{
					"name": "Tomoko",
					"value": "Tomoko"
				}
			],
			"routing": {
				"send": {
					"property": "VoiceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Speech Synthesis Task"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/speech",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
		{
			"displayName": "Engine",
			"name": "Engine",
			"type": "options",
			"default": "standard",
			"description": "<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href=\"https://docs.aws.amazon.com/polly/latest/dg/voicelist.html\">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>",
			"options": [
				{
					"name": "Standard",
					"value": "standard"
				},
				{
					"name": "Neural",
					"value": "neural"
				}
			],
			"routing": {
				"send": {
					"property": "Engine",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "arb",
			"description": "<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href=\"https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html\">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>",
			"options": [
				{
					"name": "Arb",
					"value": "arb"
				},
				{
					"name": "Cmn CN",
					"value": "cmn-CN"
				},
				{
					"name": "Cy GB",
					"value": "cy-GB"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En GB WLS",
					"value": "en-GB-WLS"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es MX",
					"value": "es-MX"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "Is IS",
					"value": "is-IS"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Nb NO",
					"value": "nb-NO"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Pl PL",
					"value": "pl-PL"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ro RO",
					"value": "ro-RO"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "Ca ES",
					"value": "ca-ES"
				},
				{
					"name": "De AT",
					"value": "de-AT"
				},
				{
					"name": "Yue CN",
					"value": "yue-CN"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Fi FI",
					"value": "fi-FI"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
		{
			"displayName": "Lexicon Names",
			"name": "LexiconNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href=\"https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html\">PutLexicon</a>.",
			"routing": {
				"send": {
					"property": "LexiconNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Format",
			"name": "OutputFormat",
			"type": "options",
			"default": "json",
			"description": "<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>",
			"options": [
				{
					"name": "JSON",
					"value": "json"
				},
				{
					"name": "Mp 3",
					"value": "mp3"
				},
				{
					"name": "Ogg Vorbis",
					"value": "ogg_vorbis"
				},
				{
					"name": "Pcm",
					"value": "pcm"
				}
			],
			"routing": {
				"send": {
					"property": "OutputFormat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
		{
			"displayName": "Sample Rate",
			"name": "SampleRate",
			"type": "string",
			"default": "",
			"description": "<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are \"8000\", \"16000\", \"22050\", and \"24000\". The default value for standard voices is \"22050\". The default value for neural voices is \"24000\".</p> <p>Valid values for pcm are \"8000\" and \"16000\" The default value is \"16000\". </p>",
			"routing": {
				"send": {
					"property": "SampleRate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
		{
			"displayName": "Speech Mark Types",
			"name": "SpeechMarkTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The type of speech marks returned for the input text.",
			"routing": {
				"send": {
					"property": "SpeechMarkTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "Text",
			"type": "string",
			"default": "",
			"description": " Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ",
			"routing": {
				"send": {
					"property": "Text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
		{
			"displayName": "Text Type",
			"name": "TextType",
			"type": "options",
			"default": "ssml",
			"description": " Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href=\"https://docs.aws.amazon.com/polly/latest/dg/ssml.html\">Using SSML</a>.",
			"options": [
				{
					"name": "Ssml",
					"value": "ssml"
				},
				{
					"name": "Text",
					"value": "text"
				}
			],
			"routing": {
				"send": {
					"property": "TextType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Voice ID",
			"name": "VoiceId",
			"type": "options",
			"default": "Aditi",
			"description": " Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href=\"https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html\">DescribeVoices</a> operation. ",
			"options": [
				{
					"name": "Aditi",
					"value": "Aditi"
				},
				{
					"name": "Amy",
					"value": "Amy"
				},
				{
					"name": "Astrid",
					"value": "Astrid"
				},
				{
					"name": "Bianca",
					"value": "Bianca"
				},
				{
					"name": "Brian",
					"value": "Brian"
				},
				{
					"name": "Camila",
					"value": "Camila"
				},
				{
					"name": "Carla",
					"value": "Carla"
				},
				{
					"name": "Carmen",
					"value": "Carmen"
				},
				{
					"name": "Celine",
					"value": "Celine"
				},
				{
					"name": "Chantal",
					"value": "Chantal"
				},
				{
					"name": "Conchita",
					"value": "Conchita"
				},
				{
					"name": "Cristiano",
					"value": "Cristiano"
				},
				{
					"name": "Dora",
					"value": "Dora"
				},
				{
					"name": "Emma",
					"value": "Emma"
				},
				{
					"name": "Enrique",
					"value": "Enrique"
				},
				{
					"name": "Ewa",
					"value": "Ewa"
				},
				{
					"name": "Filiz",
					"value": "Filiz"
				},
				{
					"name": "Gabrielle",
					"value": "Gabrielle"
				},
				{
					"name": "Geraint",
					"value": "Geraint"
				},
				{
					"name": "Giorgio",
					"value": "Giorgio"
				},
				{
					"name": "Gwyneth",
					"value": "Gwyneth"
				},
				{
					"name": "Hans",
					"value": "Hans"
				},
				{
					"name": "Ines",
					"value": "Ines"
				},
				{
					"name": "Ivy",
					"value": "Ivy"
				},
				{
					"name": "Jacek",
					"value": "Jacek"
				},
				{
					"name": "Jan",
					"value": "Jan"
				},
				{
					"name": "Joanna",
					"value": "Joanna"
				},
				{
					"name": "Joey",
					"value": "Joey"
				},
				{
					"name": "Justin",
					"value": "Justin"
				},
				{
					"name": "Karl",
					"value": "Karl"
				},
				{
					"name": "Kendra",
					"value": "Kendra"
				},
				{
					"name": "Kevin",
					"value": "Kevin"
				},
				{
					"name": "Kimberly",
					"value": "Kimberly"
				},
				{
					"name": "Lea",
					"value": "Lea"
				},
				{
					"name": "Liv",
					"value": "Liv"
				},
				{
					"name": "Lotte",
					"value": "Lotte"
				},
				{
					"name": "Lucia",
					"value": "Lucia"
				},
				{
					"name": "Lupe",
					"value": "Lupe"
				},
				{
					"name": "Mads",
					"value": "Mads"
				},
				{
					"name": "Maja",
					"value": "Maja"
				},
				{
					"name": "Marlene",
					"value": "Marlene"
				},
				{
					"name": "Mathieu",
					"value": "Mathieu"
				},
				{
					"name": "Matthew",
					"value": "Matthew"
				},
				{
					"name": "Maxim",
					"value": "Maxim"
				},
				{
					"name": "Mia",
					"value": "Mia"
				},
				{
					"name": "Miguel",
					"value": "Miguel"
				},
				{
					"name": "Mizuki",
					"value": "Mizuki"
				},
				{
					"name": "Naja",
					"value": "Naja"
				},
				{
					"name": "Nicole",
					"value": "Nicole"
				},
				{
					"name": "Olivia",
					"value": "Olivia"
				},
				{
					"name": "Penelope",
					"value": "Penelope"
				},
				{
					"name": "Raveena",
					"value": "Raveena"
				},
				{
					"name": "Ricardo",
					"value": "Ricardo"
				},
				{
					"name": "Ruben",
					"value": "Ruben"
				},
				{
					"name": "Russell",
					"value": "Russell"
				},
				{
					"name": "Salli",
					"value": "Salli"
				},
				{
					"name": "Seoyeon",
					"value": "Seoyeon"
				},
				{
					"name": "Takumi",
					"value": "Takumi"
				},
				{
					"name": "Tatyana",
					"value": "Tatyana"
				},
				{
					"name": "Vicki",
					"value": "Vicki"
				},
				{
					"name": "Vitoria",
					"value": "Vitoria"
				},
				{
					"name": "Zeina",
					"value": "Zeina"
				},
				{
					"name": "Zhiyu",
					"value": "Zhiyu"
				},
				{
					"name": "Aria",
					"value": "Aria"
				},
				{
					"name": "Ayanda",
					"value": "Ayanda"
				},
				{
					"name": "Arlet",
					"value": "Arlet"
				},
				{
					"name": "Hannah",
					"value": "Hannah"
				},
				{
					"name": "Arthur",
					"value": "Arthur"
				},
				{
					"name": "Daniel",
					"value": "Daniel"
				},
				{
					"name": "Liam",
					"value": "Liam"
				},
				{
					"name": "Pedro",
					"value": "Pedro"
				},
				{
					"name": "Kajal",
					"value": "Kajal"
				},
				{
					"name": "Hiujin",
					"value": "Hiujin"
				},
				{
					"name": "Laura",
					"value": "Laura"
				},
				{
					"name": "Elin",
					"value": "Elin"
				},
				{
					"name": "Ida",
					"value": "Ida"
				},
				{
					"name": "Suvi",
					"value": "Suvi"
				},
				{
					"name": "Ola",
					"value": "Ola"
				},
				{
					"name": "Hala",
					"value": "Hala"
				},
				{
					"name": "Andres",
					"value": "Andres"
				},
				{
					"name": "Sergio",
					"value": "Sergio"
				},
				{
					"name": "Remi",
					"value": "Remi"
				},
				{
					"name": "Adriano",
					"value": "Adriano"
				},
				{
					"name": "Thiago",
					"value": "Thiago"
				},
				{
					"name": "Ruth",
					"value": "Ruth"
				},
				{
					"name": "Stephen",
					"value": "Stephen"
				},
				{
					"name": "Kazuha",
					"value": "Kazuha"
				},
				{
					"name": "Tomoko",
					"value": "Tomoko"
				}
			],
			"routing": {
				"send": {
					"property": "VoiceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Synthesize Speech"
					]
				}
			}
		},
];
