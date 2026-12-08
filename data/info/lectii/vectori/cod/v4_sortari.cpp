#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("vect.in");
int n, v[101], a[101], fr[101];

void afisare(const char *text, int b[])
{
    cout << text;
    for (int i = 1; i <= n; i++) cout << " " << b[i];
}

int main()
{
    fin >> n;                           // valori intre 1 si 100
    for (int i = 1; i <= n; i++) fin >> v[i];

    for (int i = 1; i <= n; i++) a[i] = v[i];       // sortare prin selectie
    int sch = 0;
    for (int i = 1; i < n; i++)
    {
        int poz = i;
        for (int j = i + 1; j <= n; j++)
            if (a[j] < a[poz]) poz = j;
        if (poz != i)
        {
            int t = a[i]; a[i] = a[poz]; a[poz] = t;
            sch++;
        }
    }
    afisare("selectie:", a);
    cout << " | schimbari: " << sch << "\n";

    for (int i = 1; i <= n; i++) a[i] = v[i];       // sortare prin interschimbare (bubble sort)
    sch = 0;
    int treceri = 0;
    bool modificat;
    do
    {
        modificat = false;
        treceri++;
        for (int i = 1; i < n; i++)
            if (a[i] > a[i + 1])
            {
                int t = a[i]; a[i] = a[i + 1]; a[i + 1] = t;
                sch++;
                modificat = true;
            }
    } while (modificat);
    afisare("bubble:", a);
    cout << " | schimbari: " << sch << " treceri: " << treceri << "\n";

    for (int i = 1; i <= n; i++) fr[v[i]]++;        // sortare prin numarare
    int m = 0;
    for (int val = 1; val <= 100; val++)
        for (int t = 0; t < fr[val]; t++) a[++m] = val;
    afisare("numarare:", a);
    cout << "\n";
    return 0;
}
