#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("vect.in");
int n, v[101], S;

int main()
{
    fin >> n;
    for (int i = 1; i <= n; i++) fin >> v[i];
    fin >> S;                           // v strict crescator

    int st = 1, dr = n, nr = 0;         // doi indici, unul la fiecare capat
    while (st < dr)
    {
        int s = v[st] + v[dr];
        if (s == S)
        {
            cout << v[st] << " " << v[dr] << "\n";
            nr++;
            st++;
            dr--;
        }
        else if (s < S) st++;           // suma prea mica: mutam capatul stang
        else dr--;                      // suma prea mare: mutam capatul drept
    }
    cout << "perechi: " << nr << "\n";
    return 0;
}
