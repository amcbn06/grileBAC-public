#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("vect.in");
int n, v[101], x;

int main()
{
    fin >> n;
    for (int i = 1; i <= n; i++) fin >> v[i];
    fin >> x;                           // v este sortat crescator

    int prima = 0, ultima = 0;          // 0 = nu exista
    for (int i = 1; i <= n; i++)
        if (v[i] == x)
        {
            if (prima == 0) prima = i;
            ultima = i;
        }
    cout << "prima: " << prima << " ultima: " << ultima << "\n";

    int st = 1, dr = n, gasit = 0, pasi = 0;    // cautare binara iterativa
    while (st <= dr && !gasit)
    {
        int m = (st + dr) / 2;
        pasi++;
        if (v[m] == x) gasit = 1;
        else if (x < v[m]) dr = m - 1;
        else st = m + 1;
    }
    cout << "binar: " << (gasit ? "DA" : "NU") << " in " << pasi << " pasi\n";
    return 0;
}
