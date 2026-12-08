#include <fstream>
#include <iostream>
#include <cstring>
#include <cctype>
using namespace std;

ifstream fin("siruri.in");
char s[256];

int main()
{
    fin.getline(s, 256);                // citeste toata linia, cu spatii
    int n = strlen(s);
    int mari = 0, mici = 0, cifre = 0, vocale = 0, cuvinte = 0;
    for (int i = 0; i < n; i++)
    {
        if (isupper(s[i])) mari++;
        if (islower(s[i])) mici++;
        if (isdigit(s[i])) cifre++;
        if (isalpha(s[i]) && strchr("aeiouAEIOU", s[i]) != NULL) vocale++;
        // un cuvant incepe la un caracter diferit de spatiu aflat dupa un spatiu (sau la inceput)
        if (s[i] != ' ' && (i == 0 || s[i - 1] == ' ')) cuvinte++;
    }
    cout << "lungime: " << n << "\n";
    cout << "mari: " << mari << " mici: " << mici << " cifre: " << cifre << "\n";
    cout << "vocale: " << vocale << "\n";
    cout << "cuvinte: " << cuvinte << "\n";
    return 0;
}
