#include <iostream>
#include <cstring>
#include <algorithm>
using namespace std;

// cuvantul w este anagrama lui c ? (sc = c cu literele sortate)
bool anagrame(char w[], int lw, char sc[])
{
    if (lw != (int)strlen(sc)) return false;
    char t[25];
    strncpy(t, w, lw);                  // copie, ca sa nu stricam cuvantul din s
    t[lw] = '\0';
    sort(t, t + lw);
    return strcmp(t, sc) == 0;
}

int main()
{
    char s[105], c[25], rez[205] = "";
    cin.getline(s, 105);
    cin >> c;
    sort(c, c + strlen(c));             // sortez o singura data cuvantul c
    int n = strlen(s);

    for (int i = 0; i < n; i++)
    {
        if (s[i] != ' ' && (i == 0 || s[i - 1] == ' '))   // i = inceput de cuvant
        {
            int j = i;
            while (j < n && s[j] != ' ') j++;             // j = dupa ultima litera
            if (!anagrame(s + i, j - i, c))
            {
                if (rez[0] != '\0') strcat(rez, " ");
                strncat(rez, s + i, j - i);
            }
        }
    }

    if (rez[0] == '\0') cout << "nu exista";
    else cout << rez;
    return 0;
}
