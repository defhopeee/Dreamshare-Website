@echo off
set "SRC=C:\Users\user\.gemini\antigravity\brain\99a29b47-2e23-413a-9eaa-3b374a8f094d"
set "DST=c:\Users\user\OneDrive\Desktop\Movie Recommendation System\dreamshare-website\public\images"

copy /Y "%SRC%\sports_1768287819964.png" "%DST%\sports.png"
copy /Y "%SRC%\wellness_1768287835682.png" "%DST%\wellness.png"
copy /Y "%SRC%\extreme_1768287853283.png" "%DST%\extreme.png"
copy /Y "%SRC%\games_1768287870649.png" "%DST%\games.png"
copy /Y "%SRC%\culture_1768287911447.png" "%DST%\culture.png"
copy /Y "%SRC%\relaxation_1768287930370.png" "%DST%\relaxation.png"

if exist "%DST%\sports.png" del "%DST%\sports.jpg"
if exist "%DST%\wellness.png" del "%DST%\wellness.jpg"
if exist "%DST%\extreme.png" del "%DST%\extreme.jpg"
if exist "%DST%\games.png" del "%DST%\games.jpg"
if exist "%DST%\culture.png" del "%DST%\culture.jpg"
if exist "%DST%\relaxation.png" del "%DST%\relaxation.jpg"
