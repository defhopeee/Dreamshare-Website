@echo off
set "SRC=C:\Users\user\.gemini\antigravity\brain\99a29b47-2e23-413a-9eaa-3b374a8f094d"
set "DST=c:\Users\user\OneDrive\Desktop\Movie Recommendation System\dreamshare-website\public\images"

echo Copying images...
copy /Y "%SRC%\sports_1768287819964.png" "%DST%\sports.png"
copy /Y "%SRC%\wellness_1768287835682.png" "%DST%\wellness.png"
copy /Y "%SRC%\extreme_1768287853283.png" "%DST%\extreme.png"
copy /Y "%SRC%\games_1768287870649.png" "%DST%\games.png"
copy /Y "%SRC%\culture_1768287911447.png" "%DST%\culture.png"
copy /Y "%SRC%\relaxation_1768287930370.png" "%DST%\relaxation.png"

echo Deleting old placeholders...
del "%DST%\sports.jpg"
del "%DST%\wellness.jpg"
del "%DST%\extreme.jpg"
del "%DST%\games.jpg"
del "%DST%\culture.jpg"
del "%DST%\relaxation.jpg"

echo Done!
pause
