#include <fstream>
#include <iostream>
using namespace std;

int main()
{
    ifstream f("bac.in");
    int c, x, n = 0, cnt = 0, best = 0;
    int p0 = 0, p1 = 0, p2 = 0;            // pozitii (de la 1) a trei aparitii consecutive
    f >> c;
    while (f >> x)
    {
        n++;
        if (x == c)
        {
            if (cnt >= 2)                  // n = a treia aparitie
            {
                if (n - p0 - 1 > best) best = n - p0 - 1;
                p0 = p1; p1 = p2; p2 = n;
            }
            else if (cnt == 1) p2 = n;
            else p1 = n;
            if (cnt < 2) cnt++;
        }
    }
    if (cnt >= 2 && n - p0 > best) best = n - p0;   // ultima secventa
    cout << best;
    return 0;
}
