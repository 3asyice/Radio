const audio = document.getElementById("audioPlayer");
const source = document.getElementById("audioSource");
const startBtn = document.getElementById("startBtn");

const audioAtualTexto = document.getElementById("audio_atual");
const proximoAudioTexto = document.getElementById("proximo_audio");
const horarioAtualTexto = document.getElementById("horario_atual");

  const playlist = [
// 00h
{ nome: "The Civil Wars - Dust To Dust", arquivo: "assets/00h/TheCivilWars_DusttoDust.mp3", inicio: 0, minuto: 0, segundo: 0, fim: 1 },
// 3:47
{ nome: "The Midnight - Collateral", arquivo: "assets/00h/themidnight_collateral.mp3", inicio: 0, minuto: 3, segundo: 47, fim: 1 },
// 10:17
{ nome: "Roxette - I Don't Wanna Get Hurt", arquivo: "assets/00h/roxanne_i_dont_wanna_get_hurt.mp3", inicio: 0, minuto: 10, segundo: 17, fim: 1 },
// 14:26
{ nome: "Duran Duran - Ordinary World", arquivo: "assets/00h/duraduran_ordinaryworld.mp3", inicio: 0, minuto: 14, segundo: 26, fim: 1 },
//19:07
{ nome: "M83 - Wait", arquivo: "assets/00h/M83_Wait.mp3", inicio: 0, minuto: 19, segundo: 7, fim: 1 },
// 24:44
{ nome: "M83 - Reunion", arquivo: "assets/00h/M83_Reunion.mp3", inicio: 0, minuto: 24, segundo: 44, fim: 1 },
// 28:46
{ nome: "Tame Impala - Let It Happen", arquivo: "assets/00h/TameImpala_LetItHappen.mp3", inicio: 0, minuto: 28, segundo: 46, fim: 1 },
// 33:01
{ nome: "OneRepublic - If I Lose Myself ft. Alesso", arquivo: "assets/00h/OneRepublic_IfILoseMyself_ftAlesso.mp3", inicio: 0, minuto: 33, segundo: 1, fim: 1 },
// 36:33
{ nome: "Skrillex - Summit ft. Ellie Goulding", arquivo: "assets/00h/Skrillex_Summit_featEllieGoulding.mp3", inicio: 0, minuto: 36, segundo: 33, fim: 1 },
// 42:42
{ nome: "X Ambassadors - Renegades", arquivo: "assets/00h/XAmbassadors_Renegades.mp3", inicio: 0, minuto: 42, segundo: 42, fim: 1 },
// 45:55
{ nome: "Lola Young - Messy", arquivo: "assets/00h/LolaYoung_Messy.mp3", inicio: 0, minuto: 45, segundo: 55, fim: 1 },
// 50:27
{ nome: "The Midnight - Memories", arquivo: "assets/00h/TheMidnight_Memories.mp3", inicio: 0, minuto: 50, segundo: 27, fim: 1 },


// 01h
{ nome: "Snow Patrol - Open Your Eyes", arquivo: "assets/01h/SnowPatrol_OpenYourEyes.mp3", inicio: 1, minuto: 0, segundo: 0, fim: 2 },
// 05:43
{ nome: "Kavinsky - Pacific Coast Highway", arquivo: "assets/01h/Kavinsky_PacificCoastHighway.mp3", inicio: 1, minuto: 5, segundo: 43, fim: 2 },
// 12:02
{ nome: "Queen - Under Pressure", arquivo: "assets/01h/Queen_UnderPressure.mp3", inicio: 1, minuto: 12, segundo: 2, fim: 2 },
// 16:02
{ nome: "Billy Idol - Eyes Without A Face", arquivo: "assets/01h/BillyIdol_EyesWithoutAFace.mp3", inicio: 1, minuto: 16, segundo: 2, fim: 2 },
// 20:56
{ nome: "The Chainsmokers & Coldplay - Something Just Like This", arquivo: "assets/01h/TheChainsmokers_Coldplay_SomethingJustLikeThis.mp3", inicio: 1, minuto: 20, segundo: 56, fim: 2 },
// 25:02
{ nome: "Simple Minds - Don't You (Forget About Me)", arquivo: "assets/01h/SimpleMinds_DontYou_ForgetAboutMe.mp3", inicio: 1, minuto: 25, segundo: 2, fim: 2 },
// 29:24
{ nome: "Bonnie Tyler - Total Eclipse Of The Heart (Turn Around)", arquivo: "assets/01h/BonnieTyler_TotalEclipseoftheHeart_TurnAround.mp3", inicio: 1, minuto: 29, segundo: 24,  fim: 2 },
// 34:55
{ nome: "Adele - Someone Like You", arquivo: "assets/01h/Adele_SomeoneLikeYou.mp3", inicio: 1, minuto: 34, segundo: 55,  fim: 2 },
// 39:38 +1min
{ nome: "Adele - Rolling In The Deep", arquivo: "assets/01h/Adele_RollingintheDeep.mp3", inicio: 1, minuto: 39, segundo: 38,  fim: 2 },
// 42:25 +1min
{ nome: "Kelly Clarkson - Because Of You", arquivo: "assets/01h/KellyClarkson_BecauseOfYou.mp3", inicio: 1, minuto: 42, segundo: 25,  fim: 2 },
// 46:04 +1min
{ nome: "Where Is My Mind? (The Pixies Piano Cover)", arquivo: "assets/01h/Whereismymind_ThePixiesPianocover.mp3", inicio: 1, minuto: 46, segundo: 4,  fim: 2 },



// 2h

{ nome: "BØRNS - Past Lives", arquivo: "assets/02h/BORNSPastLives.mp3", inicio: 2, minuto: 0, segundo: 0,  fim: 3 },

{ nome: "Mr.Kitty - After Dark", arquivo: "assets/02h/MrKitty_AfterDark.mp3", inicio: 2, minuto: 4, segundo: 32, fim: 3 },
// 08:49
{ nome: "Lana Del Rei - Summertime Sadness (sxade synthwave remix)", arquivo: "assets/02h/nobody_lanadelrey_summertimesadness_sxade_synthwave_remix.mp3", inicio: 2, minuto: 8, segundo: 49,  fim: 3 },
// 12:56
{ nome: "Crystal Castles - KEROSENE", arquivo: "assets/02h/CrystalCastles_KEROSENE.mp3", inicio: 2, minuto: 12, segundo: 56,  fim: 3 },
// 16:09
{ nome: "VØJ x Narvent Memory Reboot (Slowed)", arquivo: "assets/02h/MemoryReboot.mp3", inicio: 2, minuto: 16, segundo: 9, fim: 3 },
// 20:06
{ nome: "Crystal Castles - TRANSGENDER", arquivo: "assets/02h/CrystalCastles_TRANSGENDER.mp3", inicio: 2, minuto: 20, segundo: 6,  fim: 3 },
// 23:10
{ nome: "Christina Perri - A Thousand Years", arquivo: "assets/02h/ChristinaPerri_AThousandYears.mp3", inicio: 2, minuto: 23, segundo: 10,  fim: 3 },
// 27:54
{ nome: "The Kills - Siberian Nights (Strombo Sessions)", arquivo: "assets/02h/TheKills_SiberianNights_StromboSessions.mp3", inicio: 2, minuto: 27, segundo: 54,  fim: 3 },
// 31:53 +1min
{ nome: "James Bay - Let It Go", arquivo: "assets/02h/JamesBay_LetItGo.mp3", inicio: 2, minuto: 31, segundo: 53,  fim: 3 },
// 36:02 +1min
{ nome: "Gotye - Somebody That I Used To Know (feat Kimbra)", arquivo: "assets/02h/Gotye_SomebodyThatIUsedToKnow_featKimbra.mp3", inicio: 2, minuto: 36, segundo: 2,  fim: 3 },
// 40:05
{ nome: "Yeah Yeah Yeahs - Spitting Off The Edge Of The World", arquivo: "assets/02h/YeahYeahYeahs_SpittingOfftheEdgeoftheWorld.mp3", inicio: 2, minuto: 40, segundo: 5,  fim: 3 },
// 43:03 +1min
{ nome: "Lukas Graham - 7 Years", arquivo: "assets/02h/LukasGraham_7Years.mp3", inicio: 2, minuto: 43, segundo: 3,  fim: 3 },
// 46:57
{ nome: "Sam Smith - I'm Not The Only One", arquivo: "assets/02h/SamSmith_ImNotTheOnlyOne.mp3", inicio: 2, minuto: 46, segundo: 57,  fim: 3 },
// 50:05 +1min
{ nome: "Ed Sheeran - Thinking Out Loud", arquivo: "assets/02h/EdSheeran_ThinkingOutLoud.mp3", inicio: 2, minuto: 50, segundo: 5,  fim: 3 },
// 54:54
{ nome: "Martin Garrix & Bebe Rexha - In The Name Of Love", arquivo: "assets/02h/MartinGarrix_Bebe Rexha_InTheNameOfLove.mp3", inicio: 2, minuto: 54, segundo: 54,  fim: 3 },
// 58:13 +1min
{ nome: "Charlie Puth - We Don't Talk Anymore (feat Selena Gomez)", arquivo: "assets/02h/CharliePuth_WeDontTalkAnymore_featSelenaGomez.mp3", inicio: 2, minuto: 58, segundo: 13,  fim: 3 },
// 03:01:49



// 03h

{ nome: "Kavinsky - Nightcall", arquivo: "assets/03h/Kavinsky_Nightcall.mp3", inicio: 3, minuto: 0, segundo: 0,  fim: 4 },
// 06:06 +1min
{ nome: "Kavinsky - Video Game", arquivo: "assets/03h/KAVINSKY_VideoGame.mp3", inicio: 3, minuto: 6, segundo: 6,  fim: 4 },
// 07:36
{ nome: "Weathers - Feel Good", arquivo: "assets/03h/Weathers_FeelGood.mp3", inicio: 3, minuto: 7, segundo: 36,  fim: 4 },
// 10:26 +1
{ nome: "Weathers - Problems", arquivo: "assets/03h/Weathers_Problems.mp3", inicio: 3, minuto: 10, segundo: 26,  fim: 4 },
// 13:46
{ nome: "Weathers - Shallow Water", arquivo: "assets/03h/Weathers_ShallowWater.mp3", inicio: 3, minuto: 13, segundo: 46,  fim: 4 },
// 17:06 +1min
{ nome: "Weathers - Happy Pills Water", arquivo: "assets/03h/Weathers_HappyPills.mp3", inicio: 3, minuto: 17, segundo: 6,  fim: 4 },
// 20:27
{ nome: "Kavinsky - Odd Look (feat The Weeknd", arquivo: "assets/03h/Kavinsky_OddLook_ftTheWeeknd.mp3", inicio: 3, minuto: 20, segundo: 27,  fim: 4 },
// 24:37
{ nome: "Modest Mouse - Ocean Breathes Salty", arquivo: "assets/03h/ModestMouse_OceanBreathesSalty.mp3", inicio: 3, minuto: 24, segundo: 27,  fim: 4 },
// 28:26 +1min
{ nome: "Highly Suspect - Lydia", arquivo: "assets/03h/HighlySuspect_Lydia.mp3", inicio: 3, minuto: 28, segundo: 26,  fim: 4 },
// 32:30
{ nome: "The Script - Superheroes", arquivo: "assets/03h/TheScript_Superheroes.mp3", inicio: 3, minuto: 32, segundo: 30,  fim: 4 },
// 36:16 +1min
// { nome: "Uma verdadeira despedida?", arquivo: "assets/03h/audio_final.mp3", inicio: 3, minuto: 36, segundo: 16,  fim: 3 },
{ nome: "Laurie Anderson - O Superman", arquivo: "assets/03h/LaurieAnderson_OSuperman.mp3", inicio: 3, minuto: 36, segundo: 16,  fim: 4 },
// 44:42
{ nome: "Glasvegas - Everybody's Gotto Learn Sometime", arquivo: "assets/03h/Glasvegas_EverybodysGottoLearnSometime.mp3", inicio: 3, minuto: 44, segundo: 42,  fim: 4 },
// 49:25 +min
{ nome: "The Pale Emperor disc - Marilyn Manson - Odds Of Even", arquivo: "assets/03h/MarilynManson_OddsOfEven.mp3", inicio: 3, minuto: 49, segundo: 25,  fim: 4 },
// 55:49
{ nome: "Jacob's Piano - Interstellar Variations - No Time for Caution & Cornfield Chase", arquivo: "assets/03h/JacobsPiano_Interstellar.mp3", inicio: 3, minuto: 55, segundo: 49,  fim: 4 },

// 04h
{ nome: "Start The Show", arquivo: "https://ia600206.us.archive.org/22/items/tvtunes_26707/Black%20Mirror.mp3", inicio: 4, minuto: 0, segundo: 0,  fim: 5 },
// 04:17
{ nome: "Aviso", arquivo: "assets/tape/The_Disclaimer.mp3", inicio: 4, minuto: 0, segundo: 17,  fim: 5 },
// 01:01
{ nome: "A Decisão Errada", arquivo: "assets/tape/F4LB.mp3", inicio: 4, minuto: 1, segundo: 1, fim: 5 },
// 08:57
{ nome: "Incorporação", arquivo: "assets/tape/F9LB.mp3", inicio: 4, minuto: 8, segundo: 57,  fim: 5 },
// 17:53
{ nome: "Internato", arquivo: "assets/tape/F7LB.mp3", inicio: 4, minuto: 17, segundo: 53,  fim: 5 },
// 28:53 + 1min
{ nome: "Plantão", arquivo: "assets/tape/F5LA.mp3", inicio: 4, minuto: 28, segundo: 53, fim: 5 },
// 42:12 +1min
{ nome: "A Mensagem", arquivo: "assets/tape/F6LA.mp3", inicio: 4, minuto: 42, segundo: 12, fim: 5 },
// 5:03:18

// 05h
{ nome: "A Dor do Luto", arquivo: "assets/tape/F1LA.mp3", inicio: 5, minuto: 0, segundo: 0, fim: 6 },
// 09:24
{ nome: "Bergmann", arquivo: "assets/tape/F8LA.mp3", inicio: 5, minuto: 09, segundo: 24, fim: 6 },
// 11:24
{ nome: "Campo", arquivo: "assets/tape/F6LB.mp3", inicio: 5, minuto: 11, segundo: 24, fim: 6 },
// 25:22 +1min
{ nome: "Cover de Azevedo", arquivo: "assets/tape/Cover_Azevedo.mp3", inicio: 5, minuto: 25, segundo: 22, fim: 6 },
// 26:33
{ nome: "Azevedo", arquivo: "assets/tape/F2LA.mp3", inicio: 5, minuto: 26, segundo: 33, fim: 6 },
// 27:55
{ nome: "Seções", arquivo: "assets/tape/F7LA.mp3", inicio: 5, minuto: 27, segundo: 55, fim: 6 },
// 36:08 +1min
{ nome: "Isaias", arquivo: "assets/tape/F1LB.mp3", inicio: 5, minuto: 36, segundo: 8, fim: 6 },
// 38:16
{ nome: "A Alteração — Acidente", arquivo: "assets/tape/esse_sou_eu.mp3", inicio: 5, minuto: 38, segundo: 16, fim: 6 },
// 38:50
{ nome: "A Alteração", arquivo: "assets/tape/F10LA.mp3", inicio: 5, minuto: 38, segundo: 50, fim: 6 },
// 59:07 +1min

// 06h
{ nome: "O 2º Quarto de Hora", arquivo: "assets/tape/F5LB.mp3", inicio: 6, minuto: 0, segundo: 0, fim: 7 }, 
// 15:03
{ nome: "Capisani", arquivo: "assets/tape/F8LB.mp3", inicio: 6, minuto: 15, segundo: 3, fim: 7 },
// 16:03 +1min
{ nome: "A Expulsão", arquivo: "assets/tape/F3LA.mp3", inicio: 6, minuto: 16, segundo: 3, fim: 6 },
// 30:46
{ nome: "Soares", arquivo: "assets/tape/F2LB.mp3", inicio: 6, minuto: 30, segundo: 46, fim: 7 },
// 34:56
{ nome: "A Sindicância", arquivo: "assets/tape/A_Sindicancia.mp3", inicio: 6, minuto: 34, segundo: 56, fim: 7 },
// 56:04 +1min
{ nome: "Último Episódio da Temporada 1", arquivo: "assets/tape/Last_Episode_of_The_Season1.mp3", inicio: 6, minuto: 56, segundo: 4, fim: 8 },
// 6:02:45

// 7h
{ nome: "A Fita de Lemos", arquivo: "assets/tape/F27LA.mp3", inicio: 7, minuto: 0, segundo: 0, fim: 8 },
// 08:34 +1min
{ nome: "Entrevista no Stok Center", arquivo: "assets/tape/Entrevista_no_STOK_CENTER.mp3", inicio: 7, minuto: 8, segundo: 34, fim: 8 },
// 38:41
{ nome: "Policiais Corruptos", arquivo: "assets/tape/F3LB.mp3", inicio: 7, minuto: 38, segundo: 41, fim: 8 },
// 59:18 +1min
{ nome: "Uma Ameaça para Thales", arquivo: "assets/tape/F4LA.mp3", inicio: 7, minuto: 59, segundo: 18, fim: 9 },
// 8:02:11 +1min

// 08:02:11 +1min


// 08 horas
{ nome: "The Weekend - The Hills", arquivo: "assets/08h/TheWeeknd_TheHills.mp3", inicio: 8, minuto: 0, segundo: 0, fim: 9 },
// 06:06 +1min
{ nome: "Luis Fonsi - Despacito ft. Daddy Yankee", arquivo: "assets/08h/LuisFonsi_Despacito_ftDaddyYankee.mp3", inicio: 8, minuto: 6, segundo: 6, fim: 9 },
// 09:53
{ nome: "Ed Sheeran - Shape Of You", arquivo: "assets/08h/EdSheeran_ShapeofYou.mp3", inicio: 8, minuto: 9, segundo: 53, fim: 9 },
// 13:46 +1min
{ nome: "OneRepublic - Counting Stars", arquivo: "assets/08h/OneRepublic_CountingStars.mp3", inicio: 8, minuto: 13, segundo: 46, fim: 9 },
// 17:59
{ nome: "Major Lazer ft Dj Snake - Lean On", arquivo: "assets/08h/MajorLazer_DJSnake_LeanOn.mp3", inicio: 8, minuto: 17, segundo: 59,  fim: 9 },
// 20:58 +1min
{ nome: "Twenty One Pilots - Stressed Out", arquivo: "assets/08h/twentyonepilots_StressedOut.mp3", inicio: 8, minuto: 20, segundo: 58,  fim: 9 },
// 23:20 +1min
{ nome: "Shakira - Chantaje ft. Maluma", arquivo: "assets/08h/Shakira_Chantaje_ftMaluma.mp3", inicio: 8, minuto: 23, segundo: 20, fim: 9 },
// 26:33
{ nome: "Imagine Dragons - Believer", arquivo: "assets/08h/ImagineDragons_Believer.mp3", inicio: 8, minuto: 26, segundo: 33, fim: 9 },
// 29:55
{ nome: "Eminem - Without Me", arquivo: "assets/08h/Eminem_WithoutMe.mp3", inicio: 8, minuto: 29, segundo: 55, fim: 9 },
// 34:43 +1min
{ nome: "David Guetta - Titanium ft. Sia", arquivo: "assets/08h/DavidGuetta_Titanium_ftSia.mp3", inicio: 8, minuto: 34, segundo: 43, fim: 9 },
// 38:48
{ nome: "Nirvana - Smells Like Teen Spirit", arquivo: "assets/08h/Nirvana_SmellsLikeTeenSpirit.mp3", inicio: 8, minuto: 38, segundo: 48,  fim: 9 },
// 43:26 +1min
{ nome: "Arctic Monkeys - Do I Wanna Know?", arquivo: "assets/08h/ArcticMonkeys_DoIWannaKnow.mp3", inicio: 8, minuto: 43, segundo: 26,  fim: 9 },
// 47:48
{ nome: "Mike Posner - I Took A Pill In Ibiza", arquivo: "assets/08h/MikePosner_ITookAPillInIbiza.mp3", inicio: 8, minuto: 47, segundo: 48, fim: 9 },
// 51:03 +1min
{ nome: "The Cranberries - Zombie", arquivo: "assets/08h/TheCranberries_Zombie.mp3", inicio: 8, minuto: 51, segundo: 03, fim: 9 },
// 56:09
{ nome: "Twenty One Pilots - Ride", arquivo: "assets/08h/twentyonepilots_Ride.mp3", inicio: 8, minuto: 56, segundo: 09, fim: 9 },
// 59:43
//{ nome: "Avicci - Waiting For Love", arquivo: "assets/08h/Avicii_WaitingForLove.mp3", inicio: 8, minuto: 59, segundo: 43, fim: 10 },
// 9:03:34 +1min
// 09h
{ nome: "Avicci - Waiting For Love", arquivo: "assets/08h/Avicii_WaitingForLove.mp3", inicio: 9, minuto: 0, segundo: 0, fim: 10 },
// 09h
{ nome: "Tove Lo - Habits (Stay High) Hippie Sabotage Remix", arquivo: "assets/09h/ToveLo_Habits_Stay High_Hippie_Sabotage_Remix.mp3", inicio: 9, minuto: 3, segundo: 34, fim: 10 },
// 07:52
{ nome: "Imagine Dragons - Radioactive", arquivo: "assets/09h/ImagineDragons_Radioactive.mp3", inicio: 9, minuto: 7, segundo: 52, fim: 10 },
// 10:55
{ nome: "Bruno Mars - Locked Out Of Heaven", arquivo: "assets/09h/BrunoMars_LockedOutOfHeaven.mp3", inicio: 9, minuto: 10, segundo: 55, fim: 10 },
// 14:42 +1min
{ nome: "Hajime - Miyagi &amp; Эндшпиль feat. Рем Дигга - I Got Love (Official Video)", arquivo: "assets/09h/I_Got_Love_russian_song.mp3", inicio: 9, minuto: 14, segundo: 42, fim: 10 },
// 19:17 +1min
{ nome: "Swedish House Mafia ft. John Martin - Don't You Worry Child", arquivo: "assets/09h/JohnMartin_DontYouWorryChild.mp3", inicio: 9, minuto: 19, segundo: 17, fim: 10 },
// 24:42
{ nome: "Imagine Dragons - Whatever It Takes (Official Music Video)", arquivo: "assets/09h/ImagineDragons_WhateverItTakes.mp3", inicio: 9, minuto: 24, segundo: 42, fim: 10 },
// 27:59
{ nome: "Eminem ft. Rihanna - The Monster (Explicit) [Official Video]", arquivo: "assets/09h/Eminem_ftRihanna_TheMonster.mp3", inicio: 9, minuto: 27, segundo: 59, fim: 10 },
// 32:10 +1min
{ nome: "Maroon 5 - Animals", arquivo: "assets/09h/Maroon5_Animals.mp3", inicio: 9, minuto: 32, segundo: 10, fim: 10 },
// 35:56
{ nome: "Kygo - Firestone ft. Conrad Sewell (Official Video)", arquivo: "assets/09h/Kygo_Firestone_ftConradSewell.mp3", inicio: 9, minuto: 35, segundo: 56, fim: 10 },
// 39:21 +1min
{ nome: "Robin Thicke - Blurred Lines ft. T.I., Pharrell", arquivo: "assets/09h/RobinThicke_BlurredLines_ftTIPharrell.mp3", inicio: 9, minuto: 39, segundo: 21, fim: 10 },
// 43:39
{ nome: "Hozier - Take Me To Church", arquivo: "assets/09h/Hozier_TakeMeToChurch.mp3", inicio: 9, minuto: 43, segundo: 39, fim: 10 },
// 47:40
{ nome: "The Neighbourhood - Sweater Weather (Official Video)", arquivo: "assets/09h/TheNeighbourhood_SweaterWeather.mp3", inicio: 9, minuto: 47, segundo: 40, fim: 10 },
// 51:39 +1min
{ nome: "Duke Dumont - Ocean Drive (Official Music Video)", arquivo: "assets/09h/DukeDumont_OceanDrive.mp3", inicio: 9, minuto: 51, segundo: 39, fim: 10 },
// 55:07 +1min
{ nome: "Calvin Harris - Blame ft. John Newman", arquivo: "assets/09h/CalvinHarris_Blame_ftJohn Newman.mp3", inicio: 9, minuto: 55, segundo: 07, fim: 10 },
// 58:31
{ nome: "Robin Schulz - Sugar ft. Francesco Yates", arquivo: "assets/09h/RobinSchulz_Sugar_featFrancescoYates.mp3", inicio: 9, minuto: 58, segundo: 31, fim: 11 },
// 10:02:16 +1min

// 10h
{ nome: "I Follow Rivers - Lykke Li", arquivo: "assets/10h/IFollowRivers_LykkeLi.mp3", inicio: 10, minuto: 0, segundo: 0, fim: 11 },
// 06:56
{ nome: "Lil Waybe, Wiz Khalifa & Imagine Dragons, Logic Ty Dolla $ign ft. X Ambassadors - Sucker For Pain", arquivo: "assets/10h/LilWayne_WizKhalifa_ImagineDragons_Logic_TyDollaSign_ftXAmbassadors_SuckerforPain.mp3", inicio: 10, minuto: 6, segundo: 56, fim: 11 },
// 10:58
{ nome: "Kaleo - Way Down We Go", arquivo: "assets/10h/KALEO_WayDownWeGo.mp3", inicio: 10, minuto: 10, segundo: 58, fim: 11 },
// 14:32 +1min
{ nome: "Axwell Ingrosso - More Than You Know", arquivo: "assets/10h/AxwellIngrosso_MoreThanYouKnow.mp3", inicio: 10, minuto: 14, segundo: 32, fim: 11 },
// 17:52
{ nome: "Spice Girls - Wannabe", arquivo: "assets/10h/SpiceGirls_Wannabe.mp3", inicio: 10, minuto: 17, segundo: 52, fim: 11 },
// 20:38 +1min
{ nome: "Mr. Probz - Waves", arquivo: "assets/10h/MrProbz_Waves.mp3", inicio: 10, minuto: 20, segundo: 38, fim: 11 },
// 24:29 +1min
{ nome: "G-Easy x Bebe Rexha - Me Myself & I", arquivo: "assets/10h/GEazyxBebeRexha_MeMyselfI.mp3", inicio: 10, minuto: 24, segundo: 29, fim: 11 },
// 28:37
{ nome: "#SELFIE - The Chainsmokers", arquivo: "assets/10h/SELFIE_TheChainsmokers.mp3", inicio: 10, minuto: 28, segundo: 37, fim: 11 },
// 32:15 +1min
{ nome: "Vance Joy - Riptide", arquivo: "assets/10h/VanceJoy_Riptide.mp3", inicio: 10, minuto: 32, segundo: 15, fim: 11 },
// 35:34
{ nome: "Oasis - Wonderwall", arquivo: "assets/10h/Oasis_Wonderwall.mp3", inicio: 10, minuto: 35, segundo: 34, fim: 11 },
// 39:48
{ nome: "Imagine Dragons - Bad Liar", arquivo: "assets/10h/ImagineDragons_BadLiar.mp3", inicio: 10, minuto: 39, segundo: 48, fim: 11 },
// 43:56
{ nome: "Major Lazer - Light It Up", arquivo: "assets/10h/MajorLazer_LightitUp.mp3", inicio: 10, minuto: 43, segundo: 56, fim: 11 },
// 46:41 +1min
{ nome: "Daft Punk - One More Time", arquivo: "assets/10h/DaftPunk_OneMoreTime.mp3", inicio: 10, minuto: 46, segundo: 41, fim: 11 },
// 51:40 +1min
{ nome: "Kungs vs Cookin' on 3 Burners - This Girl", arquivo: "assets/10h/KungsvsCookinon3Burners_ThisGirl.mp3", inicio: 10, minuto: 51, segundo: 40, fim: 11 },
// 54:55
{ nome: "Marshmello ft. Khalid - Silence", arquivo: "assets/10h/Marshmello_ftKhalid_Silence.mp3", inicio: 10, minuto: 54, segundo: 55, fim: 11 },
// 57:54 +1min
{ nome: "Cartoon, Jéja - On & On ft. Daniel Levi", arquivo: "assets/10h/Cartoon_Jeja_OneOn_featDanielLevi.mp3", inicio: 10, minuto: 57, segundo: 54, fim: 13 },
// next hour 01:22 +1min

// 11h
{ nome: "AC/DC - Back In Black", arquivo: "assets/11h/ACDC_BackInBlack.mp3", inicio: 11, minuto: 0, segundo: 0, fim: 12 },
// 5:35
{ nome: "Creedence Clearwater Revival - Have You Ever Seen The Rain", arquivo: "assets/11h/CreedenceClearwaterRevival_HaveYouEverSeenTheRain.mp3", inicio: 11, minuto: 5, segundo: 35, fim: 12 },
// 8:14 +1min
{ nome: "AC/DC - Highway To Hell", arquivo: "assets/11h/ACDC_HighwaytoHell.mp3", inicio: 11, minuto: 8, segundo: 14, fim: 12 },
// 11:41
{ nome: "Creedance Clearwater Ravival - Green River", arquivo: "assets/11h/GreenRiver_CreedenceClearwaterRevival.mp3", inicio: 11, minuto: 11, segundo: 41, fim: 12 },
// 14:18 +1min
{ nome: "AC/DC - Thunderstruck", arquivo: "assets/11h/ACDC_Thunderstruck.mp3", inicio: 11, minuto: 14, segundo: 18, fim: 12 },
// 19:11 +1min
{ nome: "Creedence Clearwater Revival - Fortunate Son", arquivo: "assets/11h/FortunateSon_CreedenceClearwaterRevival.mp3", inicio: 11, minuto: 19, segundo: 11, fim: 12 },
// 21:26
{ nome: "AC/DC - You Shook Me All Night Long", arquivo: "assets/11h/ACDC_YouShookMeAllNightLong.mp3", inicio: 11, minuto: 21, segundo: 26, fim: 12 },
// 24:53
{ nome: "Creedence Clearwater Revival - Lookin' Out My Back Door", arquivo: "assets/11h/LookinOutMyBackDoor_CreedenceClearwaterRevival.mp3", inicio: 11, minuto: 24, segundo: 53, fim: 12 },
// 27:19 +1min
{ nome: "The Cars - Just What I Needed (1978)", arquivo: "assets/11h/THECARS_JUSTWHATINEEDED_1978.mp3", inicio: 11, minuto: 27, segundo: 19, fim: 12 },
// 30:02 +1min
{ nome: "The Outfield - Your Love", arquivo: "assets/11h/TheOutfield_YourLove.mp3", inicio: 11, minuto: 30, segundo: 2, fim: 12 },
// 34:06
{ nome: "The Cars - The Good Times Roll (1978)", arquivo: "assets/11h/TheCars_GoodTimesRoll1978.mp3", inicio: 11, minuto: 34, segundo: 6, fim: 12 },
// 37:51
{ nome: "Don't Fear The Reaper - Blue Oyster Cult", arquivo: "assets/11h/DontFeartheReaper_BlueOysterCult.mp3", inicio: 11, minuto: 37, segundo: 51, fim: 12 },
// 42:45 +1mim
{ nome: "Guns N' Roses - Sweet Child O' Mine", arquivo: "assets/11h/GunsNRosesSweetChildOMine.mp3", inicio: 11, minuto: 42, segundo: 45, fim: 12 },
// 47:38 +1min
{ nome: "Jefferson Starship - White Rabbit (Winterland - Nov 8, 1975)", arquivo: "assets/11h/JeffersonStarship_WhiteRabbit.mp3", inicio: 11, minuto: 47, segundo: 38, fim: 12 },
// 54:22 +1min
{ nome: "Lynyrd Skynyrd - Sweet Home Alabama", arquivo: "assets/11h/LynyrdSkynyrd_SweetHomeAlabama.mp3", inicio: 11, minuto: 54, segundo: 22, fim: 12 },
// 59:08 +1min
{ nome: "Kansas - Dust In The Wind", arquivo: "assets/11h/Kansas_DustintheWind.mp3", inicio: 11, minuto: 59, segundo: 8, fim: 13 },
// 12:02:26

// 12h
{ nome: "Johann Debussy - Clair de Lune (Studio Version)", arquivo: "assets/11h/JohannDebussy_ClairdeLune.mp3", inicio: 12, minuto: 0, segundo: 0, fim: 13 },
// 07:27
{ nome: "Dance of the Sugar-Plum Fairy - Tchaikovsky  (O Quebra-Nozes)", arquivo: "assets/12h/DanceoftheSugar-PlumFairy_Tchaikovsky_OQuebra-Nozes.mp3", inicio: 12, minuto: 7, segundo: 27, fim: 13 },
// 10:09 +1min
{ nome: "Eine Klein Nachtmusik - Mozart", arquivo: "assets/12h/EineKleineNachtmusik_Mozart.mp3", inicio: 12, minuto: 10, segundo: 9, fim: 13 },
// 15:51
{ nome: "Ludwig van Beethoven - Tema - Moonlight Sonata： Adagio Sostenuto", arquivo: "assets/12h/AdagioSostenuto.mp3", inicio: 12, minuto: 15, segundo: 51, fim: 13 },
// 21:20 +1min
{ nome: "Antonio Vivaldi - Concerto Para Cordas - Concerto em Sol Maior - RV 151 ＂Alla Rustica＂", arquivo: "assets/12h/AntonioVivaldi_AllaRustica.mp3", inicio: 12, minuto: 21, segundo: 20, fim: 13 },
// 25:18 +1min
{ nome: "Johann Sebastian - Bach - Brandenburg Concerto No. 3 In G Major", arquivo: "assets/12h/JSBach_BrandenburgConcertoNo3.mp3", inicio: 12, minuto: 25, segundo: 18, fim: 13 },
// 33:04 +1min
{ nome: "Grieg： Peer Gynt Suite No. 1, Op. 46： I. Morning Mood", arquivo: "assets/12h/MorningMood.mp3", inicio: 12, minuto: 33, segundo: 4, fim: 13 },
// 37:01 +1min
{ nome: "Le carnaval des animaux： XIII. Le cygne (Arr. Hazell for Cello and Orchestra)", arquivo: "assets/12h/Lecarnavaldesanimaux.mp3", inicio: 12, minuto: 37, segundo: 1, fim: 13 },
// 40:19
{ nome: "Erik Satie - Tema - Gymnopédie No. 1", arquivo: "assets/12h/ErikSatie_Gymnopedie.mp3", inicio: 12, minuto: 40, segundo: 19, fim: 13 },
// 44:17 +1min
{ nome: "Puccini - Madame Butterfly： Un bel di vedremo [HQ]", arquivo: "assets/12h/Puccini_MadameButterfly_Unbeldivedremo.mp3", inicio: 12, minuto: 44, segundo: 17, fim: 13 },
// 49:20
{ nome: "TOSCA - Giacomo Puccini (1858-1925)", arquivo: "assets/12h/TOSCA_Giacomo_Puccini_1858-1925.mp3", inicio: 12, minuto: 49, segundo: 20, fim: 13 },
// 52:26
{ nome: "Luciano Pavarotti - Pagliacci ⧸ Act 1 Recitar!... Vesti la giubba", arquivo: "assets/12h/LucianoPavarotti_PagliacciRecitar!_Vestilagiubba.mp3", inicio: 12, minuto: 52, segundo: 26, fim: 13 },
// 56:34
{ nome: "Luciano Pavarotti -  Una furtiva lagrima", arquivo: "assets/12h/LucianoPavarottiUnafurtivalagrima.mp3", inicio: 12, minuto: 56, segundo: 34, fim: 14 },
// 13:01:16 +1min

// 13h
{ nome: "Pavarotti - Vesti La Giubba", arquivo: "assets/12h/Pavarotti_VestiLaGiubba.mp3", inicio: 13, minuto: 0, segundo: 0, fim: 14 },
// 5:15 +1min
{ nome: "The Sounds - Rock N' Roll", arquivo: "assets/13h/TheSoundsRockRoll.mp3", inicio: 13, minuto: 5, segundo: 15, fim: 14 },
// 9:12 +1min
{ nome: "Eminem - Stan ft. Dido (Official Video - Dirty Version)", arquivo: "assets/13h/EminemStanftDido.mp3", inicio: 13, minuto: 9, segundo: 12, fim: 14 },
// 17:27
{ nome: "There's someone walking behind you", arquivo: "assets/13h/FinalDestination3Thereissomeonewalkingbehindyou.mp3", inicio: 13, minuto: 17, segundo: 27, fim: 14 },
// 19:49
{ nome: "Isley Brothers - Shout", arquivo: "assets/13h/ISLEYBROTHERS_SHOUT.mp3", inicio: 13, minuto: 19, segundo: 49, fim: 14 },
// 24:29 +1min
{ nome: "Mac Miller - Self Care", arquivo: "assets/13h/MacMiller_SelfCare.mp3", inicio: 13, minuto: 24, segundo: 29, fim: 14 },
// 30:17 +1min
{ nome: "The Kills - Tape Song", arquivo: "assets/13h/TheKills_TapeSong.mp3", inicio: 13, minuto: 30, segundo: 17, fim: 14 },
// 33:57
{ nome: "The Kills - Black Baloon", arquivo: "assets/13h/TheKills_BlackBalloon.mp3", inicio: 13, minuto: 33, segundo: 57, fim: 14 },
// 37:37 +1min
{ nome: "July-1-2023 the buzzer", arquivo: "assets/13h/July-1-2023-the-buzzer.ogg.mp3", inicio: 13, minuto: 37, segundo: 37, fim: 14 },
// 39:19 +1min
{ nome: "1959 Depression Interview", arquivo: "assets/13h/1959_depression_interview.mp3", inicio: 13, minuto: 39, segundo: 19, fim: 14 },
// 48:01 +1min
{ nome: "Vai Que Bate Um Vento -  Fiduma & Jeca e @rionegroesolimões  (O Country Vive)", arquivo: "assets/13h/VaiQueBateUmVento.mp3", inicio: 13, minuto: 48, segundo: 01, fim: 14 },
// 50:41
{ nome: "Charlotte Gainsbourg - Hey Joe", arquivo: "assets/13h/CharlotteGainsbourg_HeyJoe.mp3", inicio: 13, minuto: 50, segundo: 41,  fim: 14 },
// 55:34 +1min
{ nome: "Nicky Romero - Toulouse", arquivo: "assets/13h/NickyRomero_Toulouse.mp3", inicio: 13, minuto: 55, segundo: 34,  fim: 14 },
// 59:43

// 14h
{ nome: "Melanie Martinez - Martinez", arquivo: "assets/14h/MelanieMartinez_Carousel.mp3", inicio: 14, minuto: 0, segundo: 0, fim: 15 },
// 03:50
{ nome: "Melanie Martinez - Mad Hatter", arquivo: "assets/14h/MelanieMartinez_MadHatter.mp3", inicio: 14, minuto: 3, segundo: 50, fim: 15 },
// 07:02 +1min
{ nome: "Melanie Martinez - Cry Baby", arquivo: "assets/14h/MelanieMartinez_CryBaby.mp3", inicio: 14, minuto: 7, segundo: 2,fim: 15 },
// 11:02
{ nome: "Moderat - Last Time", arquivo: "assets/14h/Moderat_LastTime.mp3", inicio: 14, minuto: 11, segundo: 2, fim: 15 },
// 14:24
{ nome: "Elton John - Rocket Man", arquivo: "assets/14h/EltonJohn_RocketMan.mp3", inicio: 14, minuto: 14, segundo: 24,  fim: 15 },
// 19:07 +1min
{ nome: "Nina Simone - Feeling Good", arquivo: "assets/14h/NinaSimone_FeelingGood.mp3", inicio: 14, minuto: 19, segundo: 7, fim: 15 },
// 22:04 +1min
{ nome: "Irma Thomas - Anyone Who Knows What Love Is (Will Understand)", arquivo: "assets/14h/IrmaThomas_AnyoneWhoKnowsWhatLoveIs.mp3", inicio: 14, minuto: 22, segundo: 4, fim: 15 },
// 25:07
{ nome: "Okay Kaya - Damn, Gravity", arquivo: "assets/14h/OkayKaya_DamnGravity.mp3", inicio: 14, minuto: 25, segundo: 7,  fim: 15 },
// 27:52
{ nome: "Martin Solveig & Dragonette - Hello", arquivo: "assets/14h/MartinSolveig_e_Dragonette_Hello.mp3", inicio: 14, minuto: 27, segundo: 52, fim: 15 },
// 31:25 +1min
{ nome: "DJ Snake, Lil Jon - Turn Down for What", arquivo: "assets/14h/DJSnake_LilJon_TurnDownforWhat.mp3", inicio: 14, minuto: 31, segundo: 25, fim: 15 },
// 34:58
{ nome: "Santo & Johnny - Sleep walk [Original instrumental]", arquivo: "assets/14h/SantoeJohnny_Sleepwalk.mp3", inicio: 14, minuto: 34, segundo: 58, fim: 15 },
// 37:17 +1min
{ nome: "The Doors - The End", arquivo: "assets/14h/TheDoors_TheEnd.mp3", inicio: 14, minuto: 37, segundo: 17, fim: 15 },
// 49:01 +1min
{ nome: "Radiohead - Exit Music (For A Film)", arquivo: "assets/14h/Radiohead_ExitMusicForAFilm.mp3", inicio: 14, minuto: 49, segundo: 1, fim: 15 },
// 53:25
{ nome: "massiveattack - Angel", arquivo: "assets/14h/massiveattack_Angel.mp3", inicio: 14, minuto: 53, segundo: 25, fim: 15 },
// 59:47

// 15h
{ nome: "PORTISHEAD - ROADS HD", arquivo: "assets/15h/PORTISHEAD-ROAD.mp3", inicio: 15, minuto: 0, segundo: 0, fim: 16 },
// 05:07
{ nome: "Skeeter Davis - The End of The World  (1962)", arquivo: "assets/15h/TheOldSkeeterDavis_TheEndofTheWorld.mp3", inicio: 15, minuto: 5, segundo: 7, fim: 16 },
// 7:48
{ nome: "Gloria Gaynor - I Will Survive", arquivo: "assets/15h/GloriaGaynor_IWillSurvive.mp3", inicio: 15, minuto: 7, segundo: 48, fim: 16 },
// 11:37 +1min
{ nome: "KMFDM - Son of a Gun", arquivo: "assets/15h/KMFDM_SonofaGun.mp3", inicio: 15, minuto: 11, segundo: 37, fim: 16 },
// 16:01 +1min
{ nome: "Excessive Force - Blitzkrieg (Sturzkampf)", arquivo: "assets/15h/Blitzkrieg_Sturzkampf.mp3", inicio: 15, minuto: 16, segundo: 1, fim: 16 },
// 19:32
{ nome: "MXRKXLO - RUN YOU MOUCH", arquivo: "assets/15h/MXRKXLO0_RUNYOUMOUCH.mp3", inicio: 15, minuto: 19, segundo: 32, fim: 16 },
// 21:33
{ nome: "Kerosene but the best part is looped", arquivo: "assets/15h/Kerosene.mp3", inicio: 15, minuto: 21, segundo: 33, fim: 16 },
// 26:01 +1min
{ nome: "Warning ⚠️ - Mc Orsen", arquivo: "assets/15h/WARNING_MCORSEN.mp3", inicio: 15, minuto: 26, segundo: 1, fim: 16 },
// 30:13
{ nome: "Wilee - Night Drive", arquivo: "assets/15h/Wilee_NightDrive.mp3", inicio: 15, minuto: 30, segundo: 13, fim: 16 },
// 32:12 +1min
{ nome: "KORDHELL - MURDER IN MY MIND", arquivo: "assets/15h/KORDHELL_MURDERINMYMIND.mp3", inicio: 15, minuto: 32, segundo: 12, fim: 16 },
// 34:32
{ nome: "INTERWORLD - METAMORPHOSIS", arquivo: "assets/15h/INTERWORLD_METAMORPHOSIS.mp3", inicio: 15, minuto: 34, segundo: 32, fim: 16 },
// 36:54
{ nome: "XTC - Making Plans For Nigel", arquivo: "assets/15h/XTC_MakingPlansForNigel.mp3", inicio: 15, minuto: 36, segundo: 54, fim: 16 },
// 40:09 +1min
{ nome: "Metallica - Fade To Black", arquivo: "assets/15h/Metallica_FadeToBlack.mp3", inicio: 15, minuto: 40, segundo: 9, fim: 16 },
// 47:07 +1min
{ nome: "Chris Isaak - Wicked Game", arquivo: "assets/15h/ChrisIsaak_WickedGame.mp3", inicio: 15, minuto: 47, segundo: 7, fim: 16 },
// 51:53
{ nome: "Missile - DOROTHY", arquivo: "assets/15h/Missile_DOROTHY.mp3", inicio: 15, minuto: 51, segundo: 53, fim: 16 },
// 55:14 +1min
{ nome: "All the Pretty Girls- Kaleo", arquivo: "assets/15h/AllthePrettyGirls_Kaleo.mp3", inicio: 15, minuto: 55, segundo: 14, fim: 16 },
// 59:44
{ nome: "Ludlow Expectations- Butch Walker", arquivo: "assets/15h/LudlowExpectations_ButchWalker.mp3", inicio: 15, minuto: 59, segundo: 44, fim: 17 },

// 16h
{ nome: "Renato Russo - Boomerang", arquivo: "assets/16h/renato_russo_-_boomerang.mp3", inicio: 16, minuto: 00, segundo: 00, fim: 17 },
// 03:30
{ nome: "Teufelslied", arquivo: "assets/16h/teufelslied.mp3", inicio: 16, minuto: 3, segundo: 30, fim: 17 },
// 06:13
{ nome: "David Bowie - Starman", arquivo: "assets/16h/DavidBowie_Starman.mp3", inicio: 16, minuto: 6, segundo: 13, fim: 17 },
// 10:25
{ nome: "Linkin Park - Burn It Down", arquivo: "assets/16h/LinkinPark_BurnItDown.mp3", inicio: 16, minuto: 10, segundo: 25, fim: 17 },
// 14:15
{ nome: "Kamaitachi - Bob", arquivo: "assets/16h/kamaitachi_bob.mp3", inicio: 16, minuto: 14, segundo: 15, fim: 17 },
// 18:27
{ nome: "Dual Core - All The Things", arquivo: "assets/16h/DualCore_All_The_Things.mp3", inicio: 16, minuto: 18, segundo: 27, fim: 17 },
// 22:38
{ nome: "Linkin Park - One Step Closer", arquivo: "assets/16h/LinkinPark_One_Step_Closer.mp3", inicio: 16, minuto: 22, segundo: 38, fim: 17 },
// 25:16




// 17h
{ nome: "Cliff Martinez - Are We Having A Party", arquivo: "assets/17h/CliffMartine_AreWeHavingAParty.mp3", inicio: 17, minuto: 0, segundo: 0, fim: 18 },
{ nome: "Lux Aeterna - REQUIEM FOR A DREAM", arquivo: "assets/17h/TheSLuxAeterna_REQUIEMFORADREAM.mp3", inicio: 17, minuto: 5, segundo: 21, fim: 18 },
// 09:12 +1min
{ nome: "Highly Suspect - I Am", arquivo: "assets/17h/HighlySuspect_IAm.mp3", inicio: 17, minuto: 9, segundo: 12, fim: 18 },
// 09:12
// 03:31
// 12:43
{ nome: "Highly Suspect - Alien Spaceship", arquivo: "assets/17h/HighlySuspect_AlienSpaceship.mp3", inicio: 17, minuto: 12, segundo: 43, fim: 18 },


// 18h
{ nome: "Mapei - Don't Wait", arquivo: "assets/18h/Mapei_DontWait.mp3", inicio: 18, minuto: 0, segundo: 0, fim: 19 },
// 03:35
{ nome: "Feist - My Moon My Man", arquivo: "assets/18h/Feist_My_Moon_My_Man.mp3", inicio: 18, minuto: 3, segundo: 35, fim: 19 },
// 07:16
{ nome: "Katy Perry - This Is How We Do", arquivo: "assets/18h/KatyPerry_This_Is_How_We_Do.mp3", inicio: 18, minuto: 7, segundo: 16, fim: 19 },
// 10:48
{ nome: "Katy Perry - Firework", arquivo: "assets/18h/KatyPerry_Firework.mp3", inicio: 18, minuto: 10, segundo: 48, fim: 19 },
// 14:41
{ nome: "Jessie J - Bang Bang ft. Ariana Grande l, Nicki Minaj", arquivo: "assets/18h/Jessie_J_Bang_Bang_ft_Ariana_Grande_Nicki_Minaj.mp3", inicio: 18, minuto: 14, segundo: 41, fim: 19 },
// 19:03
{ nome: "Katy Perry - Hot N Cold", arquivo: "assets/18h/KatyPerry_Hot_N_Cold.mp3", inicio: 18, minuto: 19, segundo: 3, fim: 19 },
// 23:46
{ nome: "Zara Larsson - Lush Life", arquivo: "assets/18h/ZaraLarsson_Lush_Life.mp3", inicio: 18, minuto: 23, segundo: 46, fim: 19 },
// 27:07
{ nome: "Jessie J - Domino", arquivo: "assets/18h/JessieJ_Domino.mp3", inicio: 18, minuto: 27, segundo: 7, fim: 19 },
// 31:01
{ nome: "Carly Rae Jepsen - Call Me Maybe", arquivo: "assets/18h/CarlyRaeJepsen_Call_Me_Maybe.mp3", inicio: 18, minuto: 31, segundo: 1, fim: 19 },
// 34:20
{ nome: "Justin Bieber - What Do You Mean?", arquivo: "assets/18h/JustinBieber_WhatDoYouMean.mp3", inicio: 18, minuto: 34, segundo: 20, fim: 19 },
// 37:45
{ nome: "Lady Gaga - Just Dance", arquivo: "assets/18h/LadyGaga_JustDance.mp3", inicio: 18, minuto: 37, segundo: 45, fim: 19 },
// 41:51
{ nome: "Rihanna - Umbrella ft. Jay-Z", arquivo: "assets/18h/Rihanna_Umbrella_ft_JAYZ.mp3", inicio: 18, minuto: 41, segundo: 51, fim: 19 },
// 46:05
{ nome: "Ke$ha - Tik Tok", arquivo: "assets/18h/Kesha_TiK_ToK.mp3", inicio: 18, minuto: 46, segundo: 5, fim: 19 },
// 49:40
{ nome: "Clean Bandit - Symphony feat. Zara Larsson", arquivo: "assets/18h/CleanBandit_Symphony_feat_ZaraLarsson.mp3", inicio: 18, minuto: 49, segundo: 40, fim: 19 },
// 53:48
{ nome: "Rihanna - S&S", arquivo: "assets/18h/Rihanna_SeS.mp3", inicio: 18, minuto: 53, segundo: 48, fim: 19 },
// 57:52
{ nome: "Nicki Minaj - Starships", arquivo: "assets/18h/NickiMinaj_Starships.mp3", inicio: 18, minuto: 57, segundo: 52, fim: 19 },

// 19h
{ nome: "Men At Work - Who Can It Be Now?", arquivo: "assets/19h/MenAtWork_WhoCanItBeNow.mp3", inicio: 19, minuto: 0, segundo: 0, fim: 20 },
// 19:03:27
{ nome: "Mental As Anything - Live It Up", arquivo: "assets/19h/MentalAsAnythingLiveItUp.mp3", inicio: 19, minuto: 3, segundo: 27, fim: 20 },
// 19:03:27
// 19:03:24
//.   6:51
{ nome: "Bryan Adams - Run To You", arquivo: "assets/19h/BryanAdams_RunToYou.mp3", inicio: 19, minuto: 6, segundo: 51, fim: 20 },
// 06:51
// 04:20
// 11:11
{ nome: "The Handsome Family - Far From Any Road", arquivo: "assets/19h/TheHandsomeFamily_FarFromAnyRoad.mp3", inicio: 19, minuto: 11, segundo: 11, fim: 20 },
// 11:11
// 02:48
// 13:59
{ nome: "Bryan Adams - Heaven", arquivo: "assets/19h/BryanAdams_Heaven.mp3", inicio: 19, minuto: 13, segundo: 59, fim: 20 },
// 13:59
// 04:31
// 18:30
{ nome: "Linkin Park - The Emptiness Machine", arquivo: "assets/19h/LinkinPark_TheEmptinessMachine.mp3", inicio: 19, minuto: 18, segundo: 30, fim: 20 },
// 18:30
// 03:20
// 21:50
{ nome: "Linkin Park - Over Each Other", arquivo: "assets/19h/OverEachOther_LinkinPark.mp3", inicio: 19, minuto: 21, segundo: 50, fim: 20 },
// 21:50
// 02:27
// 24:17
{ nome: "Pink Floyd - Time", arquivo: "assets/19h/Pink_Floyd_Time.mp3", inicio: 19, minuto: 24, segundo: 17, fim: 20 },
// 24:17
// 06:56
// 31:13
{ nome: "t.A.T.u. - All the Things She Said (FLAC) + Eu Te Amo Gabriel S.❤️", arquivo: "assets/19h/tAtu_AlltheThingsSheSaid m.mp3", inicio: 19, minuto: 31, segundo: 13, fim: 20 },
// 31:13
// 03:34
// 34:47
{ nome: "Belchior - Alucinação", arquivo: "assets/19h/Alucinacao.mp3", inicio: 19, minuto: 34, segundo: 47, fim: 20 },
// 34:47
// 05:00
// 39:47
{ nome: "Erasmo Carlos - É Preciso Dar um Jeito, Meu Amigo (Carlos, Erasmo)", arquivo: "assets/19h/ÉPrecisoDarumJeitoMeuAmigo.mp3", inicio: 19, minuto: 39, segundo: 47, fim: 20 },
// 39:47
// 03:47
// 43:34
{ nome: "Cazuza - O Tempo Não Pára", arquivo: "assets/19h/OTempoNaoPara.mp3", inicio: 19, minuto: 43, segundo: 34, fim: 20 },
 



// 20h
{ nome: "Locutor — Programação", arquivo: "assets/20h/Locutor_000.mp3", inicio: 20, minuto: 0, segundo: 0, fim: 21 },
// 00:20
{ nome: "Murcof — Reflejo", arquivo: "assets/20h/Murcof_Reflejo.mp3", inicio: 20, minuto: 0, segundo: 20, fim: 21 },
// 9:26
{ nome: "Massiveattack — Red Light Means Go", arquivo: "assets/20h/massiveattack_Red_Light_Means_Go.mp3", inicio: 20, minuto: 9, segundo: 26, fim: 21 },
// 11:30
{ nome: "Max Richter — Organum", arquivo: "assets/20h/Max_Richter_Organum.mp3", inicio: 20, minuto: 11, segundo: 30, fim: 21 },
// 14:43
{ nome: "ABBA — I Have A Dream", arquivo: "assets/20h/ABBA_I_Have_A_Dream.mp3", inicio: 20, minuto: 14, segundo: 43, fim: 21 },
// 19:19 +1min
{ nome: "N.E.R.D — Lapdance ft Lee Harvey, Vita", arquivo: "assets/20h/NERD_Lapdance_ft_Lee_Harvey_Vita.mp3", inicio: 20, minuto: 19, segundo: 19, fim: 21 },
// 22:50
{ nome: "Jessica Brown Findlay — Anyone Who Knows What Love Is", arquivo: "assets/20h/Jessica_Brown_Findlay_Anyone_who_knows_what_love_is.mp3", inicio: 20, minuto: 22, segundo: 50, fim: 21 },
// 26:52
{ nome: "Bing Abi by Stephen McKeon", arquivo: "assets/20h/Bing_Abi_by_Stephen_McKeon.mp3", inicio: 20, minuto: 26, segundo: 52, fim: 21 },
// 33:33 +1min
{ nome: "15 Million Merits — Stephen McKeon", arquivo: "assets/20h/Stephen_McKeon_15_Million_Merits.mp3", inicio: 20, minuto: 33, segundo: 33, fim: 21 },
// 38:51
{ nome: "Messa da Requiem Dies Irae by Londom Philharmonic", arquivo: "assets/20h/London_Philharmonic_Orchestra_Messa_da_Requiem_Dies_Irae.mp3", inicio: 20, minuto: 38, segundo: 51, fim: 21 },
// 41:09 +1min
{ nome: "The Entire History Of You — Stuart Earl", arquivo: "assets/20h/The_Entire_History_Of_You_by_Stuart_Earl.mp3", inicio: 20, minuto: 41, segundo: 09, fim: 21 },
// 44:18
{ nome: "Yvonne Elliman — If I Can't Have You", arquivo: "assets/20h/Yvonne_Elliman_If_I_Cant_Have_You.mp3", inicio: 20,  minuto: 44, segundo: 18, fim: 21 },
// 47:14 +1min
{ nome: "Heatwave — Boogie Nights", arquivo: "assets/20h/Heatwave_Boogie_Nights.mp3", inicio: 20, minuto: 47, segundo: 14, fim: 21 },
// 52:17
{ nome: "Bee Gees — How Deep Is Your Love", arquivo: "assets/20h/BeeGees_HowDeepIsYourLove.mp3", inicio: 20, minuto: 52, segundo: 17, fim: 21 },
// 56:23
{ nome: "Jump — Vince Pope", arquivo: "assets/20h/Jump_VincePope.mp3", inicio: 20, minuto: 56, segundo: 23, fim: 21 },
// 58:50
{ nome: "Alone — Vince Pope", arquivo: "assets/20h/Alone_VincePope.mp3", inicio: 20, minuto: 58, segundo: 50, fim: 21 },
// 21:00:19 +1min


// 21h
{ nome: "A New Home — Vince Pope", arquivo: "assets/20h/ANewHome_VincePope.mp3", inicio: 21, minuto: 0, segundo: 19, fim: 21 },
// 01:15 +1min
{ nome: "Farmer Boy — Vince Pope", arquivo: "assets/20h/FarmerBoy_VincePope.mp3", inicio: 21, minuto: 01, segundo: 15, fim: 21 },
// 02:16
{ nome: "Break My Heart — Vince Pope", arquivo: "assets/20h/BreakMyHeart_VincePope.mp3", inicio: 21, minuto: 2, segundo: 16,  fim: 21 },
// 03:06 +1min
{ nome: "Starting Over — Vince Pope", arquivo: "assets/20h/StartingOver_VincePope.mp3", inicio: 21, minuto: 3, segundo: 6, fim: 21 },
// 04:12
{ nome: "I Need You — Vince Pope", arquivo: "assets/20h/INeedYou_VincePope.mp3", inicio: 21, minuto: 4, segundo: 12, fim: 21 },
// 06:40
{ nome: "Jon Opstad — Waking Up", arquivo: "assets/20h/JonOpstad_WakingUp.mp3", inicio: 21, minuto: 6, segundo: 40, fim: 21 },
// 08:44
{ nome: "Jon Opstad — Masked Gunman", arquivo: "assets/20h/JonOpstad_MaskedGunman.mp3", inicio: 21, minuto: 8, segundo: 44, fim: 21 },
// 15:06 +1min
{ nome: "Jon Opstad — I Saw It", arquivo: "assets/20h/JonOpstad_ISawIt.mp3", inicio: 21, minuto: 15, segundo: 6, fim: 21 },
// 16:52
{ nome: "Jon Opstad — What's Your Problem?", arquivo: "assets/20h/JonOpstad_WhatsYourProblem.mp3", inicio: 21, minuto: 16, segundo: 52, fim: 21 },
// 17:58
{ nome: "The Orb - A Huge Ever Growing Pulsating Brain That Rules From The Center Of The Ultraworld", arquivo: "assets/21h/TheOrb_AHugeEvergrowingPulsatingBrainThatRulesFromTheCentreOfTheUltraworld.mp3", inicio: 21, minuto: 17, segundo: 58, fim: 22 },
// 26:09 +1min
{ nome: "Amyl and The Sniffers - Starfire 500", arquivo: "assets/21h/AmylandTheSniffers_Starfire500.mp3", inicio: 21, minuto: 26, segundo: 09, fim: 22 },
// 29:45
{ nome: "BIG SPECIAL - SHITHOUSE", arquivo: "assets/21h/BIGSPECIAL_SHITHOUSE.mp3", inicio: 21, minuto: 29, segundo: 45,  fim: 22 },
// 34:38 +1min
{ nome: "Ernitine Stoop - Suite Bergamesque, L. 75： III. Clair de lune (Transcr. V. Coeur)", arquivo: "assets/21h/ErnitineStoop_SuiteBergamesqueL75IIIClairdelune.mp3", inicio: 21, minuto: 34, segundo: 38, fim: 22 },
// 40:08 +1min
{ nome: "The Void", arquivo: "assets/21h/TheVoid.mp3", inicio: 21, minuto: 40, segundo: 08, fim: 22 },
// 44:07 +1min
{ nome: "Netflix Music - Ill be Yours Forevermore", arquivo: "assets/21h/NetflixMusic_IllBeYoursForevermore.mp3", inicio: 21, minuto: 44, segundo: 07, fim: 22 },
// 51:30
{ nome: "ч-Ziq", arquivo: "assets/21h/temaZiq.mp3", inicio: 21, minuto: 51, segundo: 30, fim: 22 },
// 56:07 +1min
{ nome: "Autechre - Eutow", arquivo: "assets/21h/Autechre_Eutow.mp3", inicio: 21, minuto: 56, segundo: 7, fim: 22 },
// 22:00:22


// 22h Hannah Baker Tapes
{ nome: "Hannah Baker Fita 1 Lado A", arquivo: "assets/HB_tape/HB_F1LA.mp3", inicio: 22, minuto: 0, segundo: 22, fim: 23 },
// 04:25
{ nome: "Hannah Baker Fita 1 Lado B", arquivo: "assets/HB_tape/HB_F1LB.mp3", inicio: 22, minuto: 4, segundo: 25, fim: 23 },
// 08:31
{ nome: "Hannah Baker Fita 2 Lado A", arquivo: "assets/HB_tape/HB_F2LA.mp3", inicio: 22, minuto: 8, segundo: 31, fim: 23 },
// 11:09 +1
{ nome: "Hannah Baker Fita 2 Lado B", arquivo: "assets/HB_tape/HB_F2LB.mp3", inicio: 22, minuto: 11, segundo: 09, fim: 23 },
// 14:18
{ nome: "Hannah Baker Fita 3 Lado A", arquivo: "assets/HB_tape/HB_F3LA.mp3", inicio: 22, minuto: 14, segundo: 18, fim: 23 },
// 15:27
{ nome: "Hannah Baker Fita 3 Lado B", arquivo: "assets/HB_tape/HB_F3LB.mp3", inicio: 22, minuto: 15, segundo: 27,  fim: 23 },
// 18:16 +1min
{ nome: "Hannah Baker Fita 4 Lado A", arquivo: "assets/HB_tape/HB_F4LA.mp3", inicio: 22, minuto: 18, segundo: 16, fim: 23 },
// 23:30
{ nome: "Hannah Baker Fita 4 Lado B", arquivo: "assets/HB_tape/HB_F4LB.mp3", inicio: 22, minuto: 23, segundo: 30, fim: 23 },
// 25:46
{ nome: "Hannah Baker Fita 5 Lado A", arquivo: "assets/HB_tape/HB_F5LA.mp3", inicio: 22, minuto: 25, segundo: 46, fim: 23 },
// 29:41 +1min
{ nome: "Hannah Baker Fita 5 Lado B", arquivo: "assets/HB_tape/HB_F5LB.mp3", inicio: 22, minuto: 29, segundo: 41, fim: 23 },
// 31:22 +1min
{ nome: "Poema de Hannah Baker", arquivo: "assets/HB_tape/other/Poema_de_Hannah.mp3", inicio: 22, minuto: 31, segundo: 22, fim: 23 },
// 33:41
{ nome: "Hannah Baker Fita 6 Lado A", arquivo: "assets/HB_tape/HB_F6LA.mp3", inicio: 22, minuto: 33, segundo: 41, fim: 23 },
// 36:31 +1min
{ nome: "Hannah Baker Fita 6 Lado B", arquivo: "assets/HB_tape/HB_F6LB.mp3", inicio: 22, minuto: 36, segundo: 31, fim: 23 },
// 40:09 +1
{ nome: "Dead Hannah Baker Speaks", arquivo: "assets/HB_tape/other/Dead_Hannah_says_everything.mp3", inicio: 22, minuto: 40, segundo: 9,  fim: 23 },
// 42:24
{ nome: "Hannah Baker Fita 7 Lado A", arquivo: "assets/HB_tape/HB_F7LA.mp3", inicio: 22, minuto: 42, segundo: 24, fim: 23 },
// 44:01 +1min
{ nome: "Hannah Baker Suicide", arquivo: "assets/HB_tape/other/the_suicide.mp3", inicio: 22, minuto: 44, segundo: 1, fim: 23 },
// 45:00
{ nome: "Surto de Clay", arquivo: "assets/HB_tape/other/Clay_A_Verdade_Vai_Aparecer.mp3", inicio: 22, minuto: 45, segundo: 0,  fim: 23 },
// 47:21
{ nome: "Hannah Baker edit", arquivo: "assets/HB_tape/other/antes_de_voce_ir.mp3", inicio: 22, minuto: 47, segundo: 21, fim: 23 },
// 51:42
{ nome: "The Night We Met - Lord Huron", arquivo: "assets/HB_tape/other/TheNightWeMet.mp3", inicio: 22, minuto: 51, segundo: 42, fim: 23 },
// 54:58
{ nome: "The Killing Moon - Echo & The Bunnyman", arquivo: "assets/HB_tape/other/TheKillingMoon.mp3", inicio: 22, minuto: 54, segundo: 58, fim: 23 },
// 59:40 +1min

// 23h
{ nome: "Downtown - Petula Clark", arquivo: "assets/23h/downtown.mp3", inicio: 23, minuto: 0, segundo: 0, fim: 24 },
// 03:10
{ nome: "Cults - Bad Things", arquivo: "assets/23h/cults---bad-things.mp3", inicio: 23, minuto: 3, segundo: 10, fim: 24 },
// 06:50
{ nome: "Laura Branigan — Self Control", arquivo: "assets/23h/Laura_Branigan_Self_Control.mp3", inicio: 23, minuto: 6, segundo: 50, fim: 24 },
// 11:55
{ nome: "Leningrad — Voyage", arquivo: "assets/23h/Leningrad_Voyage.mp3", inicio: 23, minuto: 11, segundo: 55, fim: 24 },
// 15:35 +1min
{ nome: "Hungria — Zorro do Asfalto", arquivo: "assets/23h/Hungria_Zorro_do_Asfalto.mp3", inicio: 23, minuto: 15, segundo: 35, fim: 24 },
// 19:08 +1
{ nome: "Tonight You Belong To Me", arquivo: "assets/23h/Tonight_You_Belong_To_Me.mp3", inicio: 23, minuto: 19, segundo: 8, fim: 24 },
// 21:02 +1min
{ nome: "The Future Sound of London - We Have Explosive", arquivo: "assets/21h/waves_TheFutureSoundofLondon_WeHaveExplosive.mp3", inicio: 23, minuto: 21, segundo: 02, fim: 24 },
// 27:23
{ nome: "The Stone Roses - Fools Gold", arquivo: "assets/21h/TheStoneRoses_FoolsGold.mp3", inicio: 23, minuto: 27, segundo: 23, fim: 24 },
// 31:39
{ nome: "Daniel Pemberton - USS Callister： The Next Adventures", arquivo: "assets/21h/DanielPemberton_USSCalliste_TheNextAdventures.mp3", inicio: 23, minuto: 31, segundo: 39, fim: 24 },
// 34:20 +1min
{ nome: "Scanners - Baby Blue", arquivo: "assets/23h/Scanners_BabyBlue.mp3", inicio: 23, minuto: 34, segundo: 20, fim: 24 },
// 38:48
{ nome: "Working For The Company - Graveyard Lovers", arquivo: "assets/23h/WORKINGFORTHECOMPANYGRAVEYARDLOVERS.mp3", inicio: 23, minuto: 38, segundo: 48, fim: 24 },
// 43:25 +1min
{ nome: "I Don't Want To Set The World On Fire - The Ink Spots", arquivo: "assets/23h/IDontWantToSetTheWorldOnFireTheInkSpots.mp3", inicio: 23, minuto: 43, segundo: 25, fim: 24 },
// 46:29
{ nome: "Cry - Cigarettes After Sex", arquivo: "assets/23h/Cry_CigarettesAfterSex.mp3", inicio: 23, minuto: 46, segundo: 29, fim: 24 },
// 50:43
{ nome: "BK’ part. Evinha (prod. Kolo) - Cacos De Vidro (sample： Esperar pra ver) - (Visualizer)", arquivo: "assets/23h/CacosDeVidro.mp3", inicio: 23, minuto: 50, segundo: 43, fim: 24 },
// 53:13 +1min
{ nome: "Brenn! - 4Runner", arquivo: "assets/23h/Brenn_4Runner.mp3", inicio: 23, minuto: 53, segundo: 13, fim: 24 },
// 57:24
{ nome: "Rio Romeo - Nothing's New", arquivo: "assets/23h/RioRomeo_NOTHINGsNEW.mp3", inicio: 23, minuto: 57, segundo: 24, fim: 24 },



 ];

let indiceAtual = 0;
let dataInicioFaixa = null;
let timerProximaFaixa = null;
let iniciado = false;

const inicioEmSegundos = (faixa) =>
  faixa.inicio * 3600 + faixa.minuto * 60 + faixa.segundo;

// Garante a grade em ordem cronológica
playlist.sort((a, b) => inicioEmSegundos(a) - inicioEmSegundos(b));

function segundosAgora() {
  const agora = new Date();
  return agora.getHours() * 3600 + agora.getMinutes() * 60 + agora.getSeconds();
}

function formatarHorario(date) {
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
}

function atualizarInterface(indice) {
  const atual = playlist[indice];
  const proximo = playlist[(indice + 1) % playlist.length];
  audioAtualTexto.textContent = atual.nome;
  proximoAudioTexto.textContent = proximo.nome;
  const horaInicioFormatada = formatarHorario(dataInicioFaixa);
  if (!isNaN(audio.duration) && audio.duration > 0) {
    const dataFim = new Date(dataInicioFaixa.getTime() + audio.duration * 1000);
    horarioAtualTexto.textContent = `Início: ${horaInicioFormatada} | Fim: ${formatarHorario(dataFim)}`;
  } else {
    horarioAtualTexto.textContent = `Início: ${horaInicioFormatada} | Fim: carregando...`;
  }
}

function aguardarProxima(indice) {
  const proxima = playlist[(indice + 1) % playlist.length];
  let espera = inicioEmSegundos(proxima) - segundosAgora();
  if (espera <= 0) espera += 24 * 3600;
  audioAtualTexto.textContent = "—";
  proximoAudioTexto.textContent = proxima.nome;
  horarioAtualTexto.textContent = `Próxima faixa às ${formatarHorario(new Date(Date.now() + espera * 1000))}`;
  clearTimeout(timerProximaFaixa);
  timerProximaFaixa = setTimeout(sincronizarComHorario, espera * 1000);
}

function tocarFaixa(indice, offsetSegundos = 0) {
  clearTimeout(timerProximaFaixa);
  indiceAtual = indice;
  const faixa = playlist[indice];
  source.src = faixa.arquivo;
  audio.load();
  dataInicioFaixa = new Date(Date.now() - offsetSegundos * 1000);
  
  audio.onloadedmetadata = () => {
    atualizarInterface(indice);
    if (isFinite(audio.duration) && offsetSegundos >= audio.duration) {
      aguardarProxima(indice);
      return;
    }
    audio.currentTime = offsetSegundos;
    audio.play().catch(e => console.warn("Erro ao tocar áudio:", e));
  };
  
  audio.onerror = () => {
    console.warn("Arquivo não carregou:", faixa.arquivo);
    aguardarProxima(indice);
  };
}

function sincronizarComHorario() {
  const agora = segundosAgora();
  let indice = playlist.length - 1;
  for (let i = 0; i < playlist.length; i++) {
    if (inicioEmSegundos(playlist[i]) <= agora) indice = i;
    else break;
  }
  const offset = agora - inicioEmSegundos(playlist[indice]);
  tocarFaixa(indice, offset >= 0 ? offset : 0);
}

audio.addEventListener("ended", sincronizarComHorario);

// Corrige a deriva: se o áudio sair do ponto ao vivo, volta pro lugar
setInterval(() => {
  if (!iniciado || audio.paused || !isFinite(audio.duration)) return;
  const esperado = segundosAgora() - inicioEmSegundos(playlist[indiceAtual]);
  if (esperado >= 0 && Math.abs(audio.currentTime - esperado) > 8) {
    audio.currentTime = esperado;
  }
}, 30000);

startBtn.addEventListener("click", () => {
  iniciado = true;
  startBtn.style.display = "none";
  audio.style.display = "block";
  ativarWakeLock();
  sincronizarComHorario();
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && iniciado) {
    ativarWakeLock();
    if (audio.paused) sincronizarComHorario();
  }
});

let wakeLock = null;
async function ativarWakeLock() {
  try {
    wakeLock = await navigator.wakeLock.request('screen');
  } catch (err) {
    console.error(`${err.name}, ${err.message}`);
  }
}